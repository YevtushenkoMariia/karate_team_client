/** Відповідає enum sportsman_role_type на бекенді. */
export const SportsmanStatus = {
  JUST_TRAIN: "JUST_TRAIN",
  RESERVE: "RESERVE",
  NATIONAL_TEAM: "NATIONAL_TEAM",
} as const;

export type SportsmanStatus =
  (typeof SportsmanStatus)[keyof typeof SportsmanStatus];
