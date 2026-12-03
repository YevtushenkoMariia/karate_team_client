/** Відповідає enum sportsman_role_type на бекенді. */
export const SportsmanStatus = {
  JUST_TRAIN: "JUST_TRAIN",
  RESERVE: "RESERVE",
  NATIONAL_TEAM: "NATIONAL_TEAM",
} as const;

export type SportsmanStatus =
  (typeof SportsmanStatus)[keyof typeof SportsmanStatus];

/** Єдиний довідник підписів статусів. */
export const SPORTSMAN_STATUS_LABELS: Record<SportsmanStatus, string> = {
  [SportsmanStatus.JUST_TRAIN]: "Тренуюсь",
  [SportsmanStatus.RESERVE]: "Резерв збірної",
  [SportsmanStatus.NATIONAL_TEAM]: "Збірник",
};

export function sportsmanStatusConvertor(
  status: SportsmanStatus | null | undefined,
): string {
  if (!status) {
    return "—";
  }

  return SPORTSMAN_STATUS_LABELS[status] ?? "Невідомий статус";
}

/** Варіанти для <select> — будуються з того самого довідника. */
export const SPORTSMAN_STATUS_OPTIONS: {
  value: SportsmanStatus;
  label: string;
}[] = Object.values(SportsmanStatus).map((value) => ({
  value,
  label: SPORTSMAN_STATUS_LABELS[value],
}));
