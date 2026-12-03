import axios from "axios";

import { authStorage } from "@/shared/services/authStorage";
import { USER_UPDATED_EVENT } from "@/shared/constants/auth.constants";
import { isTokenExpired } from "@/shared/utils/jwt.utils";

/** Токен помер до відправлення запиту — просити сервер немає сенсу. */
export class SessionExpiredError extends Error {
  constructor() {
    super("Сесія завершилася. Увійдіть знову");
    this.name = "SessionExpiredError";
  }
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

function endSession() {
  authStorage.clear();
  window.dispatchEvent(new Event(USER_UPDATED_EVENT));
}

api.interceptors.request.use((config) => {
  const token = authStorage.getToken();

  if (!token) {
    return config;
  }

  if (isTokenExpired(token)) {
    endSession();
    throw new SessionExpiredError();
  }

  config.headers.Authorization = `Bearer ${token}`;

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      endSession();
    }

    return Promise.reject(error);
  },
);

export default api;
