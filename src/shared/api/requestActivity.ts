import type {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";

type Listener = () => void;

/** Запит, який уже порахований: щоб не відняти його двічі. */
type CountedConfig = { _activityCounted?: boolean };

let pendingCount = 0;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

/**
 * Лічильник запитів «у повітрі». Потрібен, щоб застосунок міг показати
 * індикатор завантаження для будь-якого запиту, а не лише для тих, що
 * йдуть через TanStack Query: вхід і реєстрація, наприклад, ходять
 * напряму через сервіс.
 */
export const requestActivity = {
  start() {
    pendingCount += 1;
    emit();
  },

  finish() {
    pendingCount = Math.max(0, pendingCount - 1);
    emit();
  },

  subscribe(listener: Listener) {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  getPendingCount() {
    return pendingCount;
  },
};

function finishOnce(config?: (CountedConfig & object) | null) {
  if (config?._activityCounted) {
    config._activityCounted = false;
    requestActivity.finish();
  }
}

/**
 * Рахує запити конкретного axios-клієнта.
 *
 * Викликається до решти інтерсепторів: запитові інтерсептори axios
 * виконуються у зворотному порядку реєстрації, тому цей опиниться
 * останнім у ланцюжку — і не порахує запит, який перервали ще до
 * відправлення (наприклад, мертва сесія). Прапорець у config гарантує,
 * що відняття відбудеться рівно один раз на кожне додавання.
 */
export function trackRequestActivity(instance: AxiosInstance) {
  instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    (config as InternalAxiosRequestConfig & CountedConfig)._activityCounted =
      true;
    requestActivity.start();

    return config;
  });

  instance.interceptors.response.use(
    (response) => {
      finishOnce(response.config);

      return response;
    },
    (error: AxiosError) => {
      finishOnce(error.config);

      return Promise.reject(error);
    },
  );
}
