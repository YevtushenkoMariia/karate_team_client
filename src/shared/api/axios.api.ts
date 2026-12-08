import axios, { type InternalAxiosRequestConfig } from "axios";

import { authStorage } from "@/shared/services/authStorage";
import { isTokenExpired } from "@/shared/utils/jwt.utils";

import { ENDPOINTS } from "./endpoints";
import { endSession, refreshSession, SessionExpiredError } from "./authSession";
import { trackRequestActivity } from "./requestActivity";

export { SessionExpiredError } from "./authSession";

/** Запит, який уже ходив по новий токен: другого разу не повторюємо. */
type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean };

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Реєструється першим: запитові інтерсептори виконуються у зворотному
// порядку, тому лічильник побачить лише ті запити, які справді пішли.
trackRequestActivity(api);

function withAuthHeader(config: InternalAxiosRequestConfig, token: string) {
  config.headers.Authorization = `Bearer ${token}`;

  return config;
}

api.interceptors.request.use(async (config) => {
  const token = authStorage.getToken();

  if (!token) {
    return config;
  }

  if (!isTokenExpired(token)) {
    return withAuthHeader(config, token);
  }

  // Access-токен уже мертвий: міняємо пару до відправлення, щоб не
  // витрачати запит на гарантовану 401.
  const freshToken = await refreshSession();

  if (!freshToken) {
    throw new SessionExpiredError();
  }

  return withAuthHeader(config, freshToken);
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config as RetriableConfig | undefined;
    const isUnauthorized = error.response?.status === 401;
    const isRefreshCall = config?.url === ENDPOINTS.auth.refresh;

    if (!isUnauthorized || !config || config._retried || isRefreshCall) {
      if (isUnauthorized) {
        endSession();
      }

      return Promise.reject(error);
    }

    // Сервер відхилив токен, хоч клієнт вважав його живим (наприклад,
    // годинники розійшлися або токен відкликали): пробуємо один обмін.
    const freshToken = await refreshSession();

    if (!freshToken) {
      return Promise.reject(error);
    }

    config._retried = true;

    return api(withAuthHeader(config, freshToken));
  },
);

export default api;
