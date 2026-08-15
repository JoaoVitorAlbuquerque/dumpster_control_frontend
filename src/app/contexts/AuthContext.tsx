import { useQuery } from "@tanstack/react-query";
import { createContext, useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LauchScreen } from "../../view/components/LauchScreen.tsx";
import { localStorageKeys } from "../config/localStorageKeys";
import type { Role } from "../config/roles";
import type { User } from "../entities/User.ts";
import { useTenant } from "../hooks/useTenant";
import { authService } from "../services/authService";
import { SESSION_EXPIRED_EVENT } from "../services/httpClient";
import { usersService } from "../services/usersService.ts";
import { decodeAccessToken } from "../utils/decodeAccessToken";

interface AuthContextValue {
  signedIn: boolean;
  user: User | undefined;
  role: Role | undefined;
  signin(accessToken: string, refreshToken: string): void;
  signout(): void;
}

export const AuthContext = createContext({} as AuthContextValue);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setTenantId } = useTenant();

  const [signedIn, setSignedIn] = useState<boolean>(() => {
    return !!localStorage.getItem(localStorageKeys.ACCESS_TOKEN);
  });

  const [role, setRole] = useState<Role | undefined>(() => {
    const storedAccessToken = localStorage.getItem(
      localStorageKeys.ACCESS_TOKEN,
    );

    return storedAccessToken
      ? decodeAccessToken(storedAccessToken)?.role
      : undefined;
  });

  // Sincroniza o tenantId do TenantContext com o token já salvo (refresh de
  // página com o usuário já logado).
  useEffect(() => {
    const storedAccessToken = localStorage.getItem(
      localStorageKeys.ACCESS_TOKEN,
    );

    if (storedAccessToken) {
      setTenantId(decodeAccessToken(storedAccessToken)?.tenantId);
    }
  }, [setTenantId]);

  const handleSessionExpired = useCallback(() => {
    setRole(undefined);
    setTenantId(undefined);
    setSignedIn((wasSignedIn) => {
      if (wasSignedIn) toast.error("Sua sessão expirou!");
      return false;
    });
  }, [setTenantId]);

  const { isFetching, isSuccess, data } = useQuery({
    queryKey: ["users", "me"],
    // A derrubada da sessão mora aqui, e não num efeito que observa `isError`:
    // a falha é um evento da requisição, não um estado a sincronizar. Com
    // `retry: false` no QueryClient, isto roda uma vez por tentativa falha.
    queryFn: async () => {
      try {
        return await usersService.me();
      } catch (error) {
        handleSessionExpired();
        throw error;
      }
    },
    enabled: signedIn,
    staleTime: Infinity,
  });

  const signin = useCallback(
    (accessToken: string, refreshToken: string) => {
      localStorage.setItem(localStorageKeys.ACCESS_TOKEN, accessToken);
      localStorage.setItem(localStorageKeys.REFRESH_TOKEN, refreshToken);

      const payload = decodeAccessToken(accessToken);
      setRole(payload?.role);
      setTenantId(payload?.tenantId);
      setSignedIn(true);
    },
    [setTenantId],
  );

  const signout = useCallback(() => {
    const refreshToken = localStorage.getItem(localStorageKeys.REFRESH_TOKEN);

    if (refreshToken) {
      authService.logout({ refreshToken }).catch(() => {});
    }

    localStorage.removeItem(localStorageKeys.ACCESS_TOKEN);
    localStorage.removeItem(localStorageKeys.REFRESH_TOKEN);
    setSignedIn(false);
    setRole(undefined);
    setTenantId(undefined);
  }, [setTenantId]);

  // Refresh rotativo falhou (ou não havia refresh token) - httpClient já
  // limpou o localStorage e avisa por aqui pra sincronizar o estado em React.
  useEffect(() => {
    window.addEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);

    return () => {
      window.removeEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
    };
  }, [handleSessionExpired]);

  return (
    <AuthContext.Provider
      value={{
        signedIn: isSuccess && signedIn,
        user: data,
        role,
        signin,
        signout,
      }}
    >
      <LauchScreen isLoading={isFetching} />

      {!isFetching && children}
    </AuthContext.Provider>
  );
}
