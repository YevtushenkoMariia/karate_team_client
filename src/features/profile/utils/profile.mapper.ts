import { toApiDate, toDateInputValue } from "@/shared/utils/dataFormatter";
import type { StoredUserData } from "@/shared/types/auth.types";

import type {
  Profile,
  ProfileDraft,
  ProfileUpdateRequest,
} from "../types/profile.types";

/**
 * Готує профіль до показу у формі: дата народження переводиться
 * у формат <input type="date"> (YYYY-MM-DD).
 */
export function toProfileFormValues(profile: Profile): Profile {
  return {
    ...profile,
    birth_date: toDateInputValue(profile.birth_date),
  };
}

/** Прибирає поля зі значенням undefined: їх не треба відправляти. */
function omitUndefined<T extends object>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, fieldValue]) => fieldValue !== undefined),
  ) as T;
}

/**
 * Чернетка форми → тіло запиту PUT /user/profile-update.
 * `undefined` означає «не змінювати», явний `null` у city/club — «очистити».
 * Місто й клуб сервер приймає за назвою (findOrCreateCity/Club).
 */
export function toProfileUpdateRequest(
  draft: ProfileDraft,
): ProfileUpdateRequest {
  // Явний null у city/club лишається — це «очистити поле».
  return omitUndefined({
    name: draft.name,
    surname: draft.surname,
    email: draft.email,
    gender: draft.gender ?? undefined,
    phone_number: draft.phone_number ?? undefined,
    birth_date: toApiDate(draft.birth_date),
    city: draft.city === undefined ? undefined : (draft.city?.name ?? null),
    club: draft.club === undefined ? undefined : (draft.club?.name ?? null),
    karate_level: draft.karate_level ?? undefined,
    position: draft.position ?? undefined,
    specialization: draft.specialization ?? undefined,
    status: draft.status ?? undefined,
  });
}

/** Профіль → дані користувача, які тримає AuthContext. */
export function toStoredUser(profile: Profile): StoredUserData {
  return {
    id: profile.id,
    role: profile.role,
    name: profile.name,
    surname: profile.surname,
  };
}
