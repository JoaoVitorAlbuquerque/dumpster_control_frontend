import type { Role } from "../config/roles";

export interface User {
  name: string;
  email: string;
  role: Role;
}

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  invitationPending: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AccountOption {
  id: string;
  name: string;
  role: Role;
}
