import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../app/hooks/useAuth";
import type { Role } from "../app/config/roles";

interface AuthGuardProps {
  isPrivate: boolean;
  /** Papéis com acesso à rota. Omitido = qualquer papel autenticado. */
  roles?: Role[];
}

export function AuthGuard({ isPrivate, roles }: AuthGuardProps) {
  const { signedIn, role } = useAuth();

  if (!signedIn && isPrivate) {
    return <Navigate to="/" replace />;
  }

  if (signedIn && !isPrivate) {
    return <Navigate to="/admin" replace />;
  }

  if (signedIn && roles && role && !roles.includes(role)) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}
