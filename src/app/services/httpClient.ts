import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import toast from "react-hot-toast";
import { localStorageKeys } from "../config/localStorageKeys";
import { getTenantSlug } from "../utils/getTenantSlug";

export const SESSION_EXPIRED_EVENT = "auth:session-expired";

const baseURL = import.meta.env.VITE_API_URL;

export const httpClient = axios.create({ baseURL });

// Instância separada só para o refresh, pra não recair no interceptor de
// response do httpClient (evitaria recursão em caso de refresh falhar com 401).
const refreshClient = axios.create({ baseURL });

function getTenantHeaders(): Record<string, string> {
  const tenantSlug = getTenantSlug();
  const headers: Record<string, string> = {
    "x-correlation-id": crypto.randomUUID(),
  };

  if (tenantSlug) headers["x-tenant"] = tenantSlug;

  return headers;
}

httpClient.interceptors.request.use((config) => {
  Object.assign(config.headers, getTenantHeaders());

  const accessToken = localStorage.getItem(localStorageKeys.ACCESS_TOKEN);
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

function clearSession() {
  localStorage.removeItem(localStorageKeys.ACCESS_TOKEN);
  localStorage.removeItem(localStorageKeys.REFRESH_TOKEN);
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
}

let isRefreshing = false;
let pendingRequests: Array<(accessToken: string | null) => void> = [];

function resolvePendingRequests(accessToken: string | null) {
  pendingRequests.forEach((callback) => callback(accessToken));
  pendingRequests = [];
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const { response, config } = error;

    if (!config) return Promise.reject(error);

    if (response?.status === 429) {
      toast.error("Muitas tentativas. Aguarde um instante e tente novamente.");
      return Promise.reject(error);
    }

    const originalRequest = config as RetryableConfig;
    const isAuthEndpoint = originalRequest.url?.startsWith("/auth/");

    if (response?.status !== 401 || isAuthEndpoint || originalRequest._retry) {
      return Promise.reject(error);
    }

    const refreshToken = localStorage.getItem(localStorageKeys.REFRESH_TOKEN);

    if (!refreshToken) {
      clearSession();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // Refresh é rotativo e de uso único: se já tem um em andamento, entra na
    // fila e reaproveita o resultado dele em vez de disparar outro.
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingRequests.push((accessToken) => {
          if (!accessToken) {
            reject(error);
            return;
          }

          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          resolve(httpClient(originalRequest));
        });
      });
    }

    isRefreshing = true;

    try {
      const { data } = await refreshClient.post<RefreshResponse>(
        "/auth/refresh",
        { refreshToken },
        { headers: getTenantHeaders() },
      );

      localStorage.setItem(localStorageKeys.ACCESS_TOKEN, data.accessToken);
      localStorage.setItem(localStorageKeys.REFRESH_TOKEN, data.refreshToken);
      resolvePendingRequests(data.accessToken);

      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
      return httpClient(originalRequest);
    } catch (refreshError) {
      resolvePendingRequests(null);
      clearSession();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
