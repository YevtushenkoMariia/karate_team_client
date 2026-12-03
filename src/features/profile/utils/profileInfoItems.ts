import { formatDateForView } from "@/shared/utils/dataFormatter";
import { userFormatter } from "@/shared/utils/profile";
import {
  karateLevelConvertor,
  sportsmeStatusConvertor,
} from "@/shared/utils/sportsmen";

import type { Profile } from "../types/profile.types";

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

/** Поля, які залежать від ролі. */
export function getRoleSpecificItems(
  profile: Profile | null,
): ProfileInfoItem[] {
  if (profile?.role === "SPORTSMAN") {
    return [
      { label: "Рівень", value: karateLevelConvertor(profile.karate_level) },
      { label: "Клуб", value: profile.club?.name ?? EMPTY },
      { label: "Статус", value: sportsmeStatusConvertor(profile.status) },
      {
        label: "Тренер",
        value: profile.coach
          ? userFormatter.GetDisplayName(
              profile.coach.name,
              profile.coach.surname,
            )
          : EMPTY,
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
