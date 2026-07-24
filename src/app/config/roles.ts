export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  OPERATOR: "OPERATOR",
  USER: "USER",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
