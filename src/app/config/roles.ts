export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  OPERATOR: "OPERATOR",
  USER: "USER",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_LABELS: Record<Role, string> = {
  SUPER_ADMIN: "Super admin",
  ADMIN: "Admin",
  OPERATOR: "Operador",
  USER: "Cidadão",
};

export const roleOptions = Object.entries(ROLE_LABELS).map(
  ([value, label]) => ({ value: value as Role, label }),
);
