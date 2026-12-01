import type { Role } from "./roles";

export type StoredUserData = {
  id: string;
  role: Role;
  name: string;
  surname: string;
};
