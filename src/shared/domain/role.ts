export type Role = "ADMIN" | "SPORTSMAN" | "COACH";

export const APP_ROLES: Role[] = ["ADMIN", "COACH", "SPORTSMAN"];

/** Єдиний довідник підписів ролей. */
export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Адміністратор",
  COACH: "Тренер",
  SPORTSMAN: "Спортсмен",
};
