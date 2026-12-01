import { type Role } from "@/shared/types/roles";
import { type KarateLevel } from "@/shared/types/karate_level";
import { type Gender } from "@/shared/types/gender.types";
import { type SportsmanStatus } from "@/shared/types/sportsmanStatus.types";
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

/**
 * Body for PUT /api/v1/user/profile-update — matches server UpdateProfileBody.
 * `undefined` означає «не змінювати», явний `null` у city/club — «очистити».
 * Місто й клуб сервер приймає за назвою (findOrCreateCity/Club),
 * тому в UI вибір робиться за id, а на запит іде назва вибраного варіанта.
 */
export type ProfileUpdateRequest = {
  name?: string;
  surname?: string;
  email?: string;
  gender?: Gender;
  phone_number?: string;
  birth_date?: string;
  city?: string | null;
  club?: string | null;
  karate_level?: KarateLevel;
  position?: string;
  specialization?: string;
  status?: SportsmanStatus;
};

/** Поля, спільні для всіх ролей (ProfileIdentityDto на бекенді). */
type ProfileBase = {
  id: Id;
  name: string;
  surname: string;
  email: string;
  gender: Gender | null;
  phone_number: string | null;
  birth_date: string | null;
};

/** Поля, які є лише в ролей із «спортивним» профілем. */
type MemberProfileBase = ProfileBase & {
  karate_level: KarateLevel | null;
  city: ProfileLocation | null;
  club: ProfileLocation | null;
};

export type ProfileSportsmanData = MemberProfileBase & {
  role: "SPORTSMAN";
  status: SportsmanStatus | null;
  coach: ProfileCoachRef | null;
};

export type ProfileCoachData = MemberProfileBase & {
  role: "COACH";
  position: string | null;
  specialization: string | null;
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

/** Роль, у якої є спортивна частина профілю (місто, клуб, рівень). */
export type MemberProfile = ProfileSportsmanData | ProfileCoachData;

/**
 * Профіль у стані редагування: усі поля опційні, бо форма заповнюється
 * поступово, а роль визначає, які поля взагалі показуються.
 */
export type ProfileDraft = Partial<
  Omit<ProfileSportsmanData, "role"> & Omit<ProfileCoachData, "role">
> & {
  role?: Profile["role"];
};
