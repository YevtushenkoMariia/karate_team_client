import type { LocationOption } from "../types/locations.type";
import { SportsmanStatus } from "@/shared/types/sportsmanStatus.types";
import { sportsmeStatusConvertor } from "@/shared/utils/sportsmen";

export const STATUS_OPTIONS: { value: SportsmanStatus; label: string }[] =
  Object.values(SportsmanStatus).map((value) => ({
    value,
    label: sportsmeStatusConvertor(value),
  }));

export const FALLBACK_CITIES: LocationOption[] = [
  { id: "kyiv", name: "Київ" },
  { id: "lviv", name: "Львів" },
];

export const FALLBACK_CLUBS: LocationOption[] = [
  { id: "club-1", name: "KARATE CLUB 1" },
  { id: "club-2", name: "KARATE CLUB 2" },
];
