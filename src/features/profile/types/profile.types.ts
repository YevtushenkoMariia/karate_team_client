import { type Role } from "@/shared/types/roles";
import { type KarateLevel } from "@/shared/types/karate_level";
import type { Id } from "@/shared/types/id.types";

export type ProfileLocation = {
  id: Id;
  name: string;
};

export type ProfileCoachRef = {
  id: Id;
  name: string;
  surname: string;
};

export type ProfileRequest = {
  userId: Id;
  role: Role;
};

/** Body for PUT /api/v1/user/profile-update — matches server UpdateUserProfileSchema */
export type ProfileUpdateRequest = {
  name?: string;
  surname?: string;
  email?: string;
  gender?: string;
  phone_number?: string;
  birth_date?: string;
  city?: string;
  club?: string;
  karate_level?: string;
  position?: string;
  specialization?: string;
  status?: string;
};

/** Поля, спільні для всіх ролей. */
type ProfileBase = {
  id: Id;
  name: string;
  surname: string;
  email: string;
  gender: string;
  phone_number: string;
  birth_date: string;
  city: ProfileLocation | null;
};

export type ProfileSportsmanData = ProfileBase & {
  role: "SPORTSMAN";
  karate_level: KarateLevel;
  club: ProfileLocation | null;
  status: string;
  coach: ProfileCoachRef | null;
};

export type ProfileCoachData = ProfileBase & {
  role: "COACH";
  karate_level: KarateLevel;
  club: ProfileLocation | null;
  position: string;
  specialization: string;
};

export type ProfileAdminData = ProfileBase & {
  role: "ADMIN";
};

/**
 * Єдиний тип профілю — discriminated union за полем `role`.
 * Використовується і як відповідь API, і як модель для UI,
 * тому кастинг між «response» і «data» типами більше не потрібен.
 */
export type Profile =
  | ProfileSportsmanData
  | ProfileCoachData
  | ProfileAdminData;
