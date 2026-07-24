import type { Role } from "../config/roles";

export interface AccessTokenPayload {
  sub: string;
  tenantId: string;
  role: Role;
  exp: number;
  iat: number;
}

export function decodeAccessToken(
  accessToken: string,
): AccessTokenPayload | null {
  try {
    const payload = accessToken.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");

    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}
