import axios from "axios";
import { z } from "zod";

import { USER_UPDATED_EVENT } from "@/shared/constants/auth.constants";
import { authStorage } from "@/shared/services/authStorage";

import { ENDPOINTS } from "./endpoints";
import { trackRequestActivity } from "./requestActivity";

/** Токен помер, а поновити сесію нічим — просити сервер немає сенсу. */
export class SessionExpiredError extends Error {
  constructor() {
    super("Сесія завершилася. Увійдіть знову");
    this.name = "SessionExpiredError";
  }
}

const refreshResponseSchema = z.object({
  token: z.string().min(1),
  refreshToken: z.string().min(1),
});

/**
 * Окремий клієнт без інтерсепторів: інакше запит на поновлення пари
 * токенів сам пішов би через перевірку токена й зациклився.
 */
const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Поновлення пари токенів — теж запит: користувач має бачити, що
// застосунок працює, а не завис.
trackRequestActivity(refreshClient);

/** Поновлення в процесі: паралельні запити чекають на один обмін. */
let pendingRefresh: Promise<string | null> | null = null;

export function endSession() {
  authStorage.clear();
  window.dispatchEvent(new Event(USER_UPDATED_EVENT));
}

async function exchangeRefreshToken(refreshToken: string) {
  const response = await refreshClient.post(ENDPOINTS.auth.refresh, {
    refreshToken,
  });
  const tokens = refreshResponseSchema.parse(response.data);

  authStorage.setTokens(tokens);
  window.dispatchEvent(new Event(USER_UPDATED_EVENT));

  return tokens.token;
}

/**
 * Обмінює refresh-токен на нову пару й повертає свіжий access-токен.
 * Якщо сервер відмовив (токен відкликаний або протермінований) —
 * сесія завершується, бо іншого способу її продовжити немає.
 *
 * Запити, що прийшли під час обміну, отримують той самий проміс:
 * сервер обертає refresh-токени, тому другий паралельний обмін
 * відкликав би щойно виданий токен.
 */
export function refreshSession(): Promise<string | null> {
  if (pendingRefresh) {
    return pendingRefresh;
  }

  const refreshToken = authStorage.getRefreshToken();

  if (!refreshToken) {
    endSession();

    return Promise.resolve(null);
  }

  pendingRefresh = exchangeRefreshToken(refreshToken)
    .catch(() => {
      endSession();

      return null;
    })
    .finally(() => {
      pendingRefresh = null;
    });

  return pendingRefresh;
}

/** Лише для тестів: скидає стан обміну між кейсами. */
export function resetRefreshState() {
  pendingRefresh = null;
}
