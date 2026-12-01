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

export interface ProfileData {
  id: Id;
  name: string;
  surname: string;
  role: Role;
  email: string;
  gender: string;
  phone_number: string;
  birth_date: string;
  city: ProfileLocation | null;
}

export type ProfileSportsmanData = Omit<ProfileData, "role"> & {
  role: "SPORTSMAN";
  karate_level: KarateLevel;
  club: ProfileLocation | null;
  status: string;
  coach: ProfileCoachRef | null;
};

export type ProfileCoachData = Omit<ProfileData, "role"> & {
  role: "COACH";
  karate_level: KarateLevel;
  club: ProfileLocation | null;
  position: string;
  specialization: string;
};

export type ProfileUpdateResponse =
  | ProfileSportsmanData
  | ProfileCoachData
  | ProfileData;
