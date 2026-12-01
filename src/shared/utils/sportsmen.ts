import type { KarateLevel } from "../types/karate_level";
import { SportsmanStatus } from "../types/sportsmanStatus.types";

const STATUS_LABELS: Record<SportsmanStatus, string> = {
  [SportsmanStatus.JUST_TRAIN]: "Тренуюсь",
  [SportsmanStatus.RESERVE]: "Резерв збірної",
  [SportsmanStatus.NATIONAL_TEAM]: "Збірник",
};

export function sportsmeStatusConvertor(
  status: SportsmanStatus | null | undefined,
): string {
  if (!status) {
    return "—";
  }

  return STATUS_LABELS[status] ?? "Невідомий статус";
}

export function karateLevelConvertor(
  level: KarateLevel | null | undefined,
): string {
  if (!level) return "—";

  const [type, rank] = level.split("_");

  if (!rank || !type) return level;

  const normalizedType =
    type === "KYU" ? "Kyu" : type === "DAN" ? "Dan" : type;

  return `${rank} ${normalizedType}`;
}
