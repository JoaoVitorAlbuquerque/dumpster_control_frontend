import type { Role } from "../config/roles";

export interface User {
  // id: string;
  // cpf: string;
  name: string;
  email: string;
  role: Role;
}
