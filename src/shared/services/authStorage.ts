import {
  REFRESH_TOKEN_KEY,
  TOKEN_KEY,
  USER_KEY,
} from "../constants/auth.constants";
import type { StoredUserData } from "../types/auth.types";
import { isTokenExpired } from "../utils/jwt.utils";

export type StoredSession = {
  token: string | null;
  user: StoredUserData | null;
};

/** Пара токенів, яку віддає сервер на /login, /register і /refresh. */
export type StoredTokens = {
  token: string;
  refreshToken: string;
};

/**
 * Сесія лежить у localStorage. Обмеження відоме й зафіксоване в README
 * («Безпека: відомі обмеження»): будь-який XSS-скрипт може прочитати
 * токен. Повне рішення — httpOnly + Secure + SameSite cookie з боку
 * сервера; тут лишаємо компроміс поточної версії.
 */
export const authStorage = {
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  /**
   * Refresh-токен живе довше за access і не має exp, який читає клієнт:
   * його термін знає лише сервер, тому перевіряємо не час, а відповідь
   * ендпоінта /auth/refresh.
   */
  getRefreshToken() {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  getUser(): StoredUserData | null {
    const raw = localStorage.getItem(USER_KEY);

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as StoredUserData;
    } catch {
      return null;
    }
  },

  setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  },

  setTokens({ token, refreshToken }: StoredTokens) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },

  setUser(user: StoredUserData) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  /**
   * Сесія зі сховища. Протермінований access-токен сам по собі вже не
   * означає кінець сесії: якщо є refresh-токен, перший же запит обміняє
   * пару (див. axios.api). Сесію чистимо лише коли відновити її нічим.
   */
  getSession(): StoredSession {
    const token = this.getToken();

    if (!token) {
      return { token: null, user: null };
    }

    if (isTokenExpired(token) && !this.getRefreshToken()) {
      this.clear();

      return { token: null, user: null };
    }

    return { token, user: this.getUser() };
  },
};
