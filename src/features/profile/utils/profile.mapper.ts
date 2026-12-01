import { toDateInputValue } from "@/shared/utils/dataFormatter";
import type { Profile } from "../types/profile.types";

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
