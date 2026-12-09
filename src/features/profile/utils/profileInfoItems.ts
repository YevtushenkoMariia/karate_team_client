import { formatDateForView } from "@/shared/utils/dataFormatter";
import { userFormatter } from "@/shared/utils/profile";
import {
  karateLevelConvertor,
  sportsmanStatusConvertor,
} from "@/shared/domain";
import type { KarateLevel } from "@/shared/domain";

import type { Profile, ProfileCoachRef } from "../types/profile.types";

const EMPTY_PLACEHOLDER = "—";

/** Імена тренерів одним рядком; порожній список — прочерк. */
export function formatCoaches(coaches: ProfileCoachRef[]): string {
  if (coaches.length === 0) {
    return EMPTY_PLACEHOLDER;
  }

  return coaches
    .map((coach) => userFormatter.GetDisplayName(coach.name, coach.surname))
    .join(", ");
}

export type ProfileInfoItem = {
  label: string;
  value: string;
};

const EMPTY = "—";

/** Поля, які показуємо всім ролям. */
export function getGeneralInfoItems(
  profile: Profile | null,
): ProfileInfoItem[] {
  const city = profile && "city" in profile ? profile.city : null;

  return [
    { label: "Електронна пошта", value: profile?.email ?? EMPTY },
    { label: "Номер телефону", value: profile?.phone_number ?? EMPTY },
    {
      label: "Дата народження",
      value: formatDateForView(profile?.birth_date),
    },
    { label: "Місто", value: city?.name ?? EMPTY },
  ];
}

/** Ранг профілю, якщо роль його має. У адміністратора рангу немає. */
export function getKarateLevel(profile: Profile | null): KarateLevel | null {
  if (profile?.role === "SPORTSMAN" || profile?.role === "COACH") {
    return profile.karate_level;
  }

  return null;
}

/** Поля, які залежать від ролі. */
export function getRoleSpecificItems(
  profile: Profile | null,
): ProfileInfoItem[] {
  if (profile?.role === "SPORTSMAN") {
    return [
      { label: "Рівень", value: karateLevelConvertor(profile.karate_level) },
      { label: "Клуб", value: profile.club?.name ?? EMPTY },
      { label: "Статус", value: sportsmanStatusConvertor(profile.status) },
      {
        label: profile.coaches.length > 1 ? "Тренери" : "Тренер",
        value: formatCoaches(profile.coaches),
      },
    ];
  }

  if (profile?.role === "COACH") {
    return [
      { label: "Рівень", value: karateLevelConvertor(profile.karate_level) },
      { label: "Клуб", value: profile.club?.name ?? EMPTY },
      { label: "Посада", value: profile.position ?? EMPTY },
      { label: "Спеціалізація", value: profile.specialization ?? EMPTY },
    ];
  }

  return [];
}
