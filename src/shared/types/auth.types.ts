import type { Role } from "../domain";

export type StoredUserData = {
  id: string;
  role: Role;
  name: string;
  surname: string;
};
