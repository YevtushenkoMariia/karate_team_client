import { TOKEN_KEY, USER_KEY } from "../constants/auth.constants";
import type { StoredUserData } from "../types/auth.types";
import { isTokenExpired } from "../utils/jwt.utils";

export type StoredSession = {
  token: string | null;
  user: StoredUserData | null;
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

  setUser(user: StoredUserData) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  /**
   * Сесія зі сховища. Протермінований токен одразу прибирається,
   * щоб застосунок не стартував у стані «залогінений».
   */
  getSession(): StoredSession {
    const token = this.getToken();

    if (!token || isTokenExpired(token)) {
      if (token) {
        this.clear();
      }

      return { token: null, user: null };
    }

    return { token, user: this.getUser() };
  },
};
