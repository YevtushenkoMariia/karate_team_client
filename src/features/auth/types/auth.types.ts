import type { StoredUserData } from "@/shared/types/auth.types";
import type { Role } from "@/shared/domain";

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  role: Role;
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmPassword: string;
};

/** Користувач у відповіді auth (AuthUserDto на бекенді). */
export type AuthUserDto = StoredUserData;

/**
 * Єдиний формат відповіді auth: успіх позначає HTTP-статус,
 * помилки приходять як { statusCode, error, message } і
 * перетворюються в помилку axios.
 */
export type AuthResponse = {
  user: AuthUserDto;
  /** Короткоживучий access-токен (15 хвилин на бекенді). */
  token: string;
  /** Довгоживучий refresh-токен: лежить у БД і може бути відкликаний. */
  refreshToken: string;
};

export type { StoredUserData };
