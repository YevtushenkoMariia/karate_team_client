import { useEffect, useState, useSyncExternalStore } from "react";

import { requestActivity } from "@/shared/api/requestActivity";

const SERVER_SNAPSHOT = false;

function hasPendingRequests() {
  return requestActivity.getPendingCount() > 0;
}

/** Чи є зараз хоч один запит у повітрі. */
export function useHasPendingRequests() {
  return useSyncExternalStore(
    requestActivity.subscribe,
    hasPendingRequests,
    () => SERVER_SNAPSHOT,
  );
}

type IndicatorOptions = {
  /** Швидкі запити індикатор не показує взагалі. */
  delayMs?: number;
  /** А показаний — не зникає швидше, ніж його встигнуть побачити. */
  minVisibleMs?: number;
};

/**
 * Прапорець для індикатора завантаження: з'являється лише якщо запит
 * триває довше за `delayMs`, і тримається щонайменше `minVisibleMs`.
 * Без цих двох затримок індикатор блимає на кожному швидкому запиті й
 * сам створює відчуття смикання.
 */
export function useRequestIndicator({
  delayMs = 200,
  minVisibleMs = 400,
}: IndicatorOptions = {}) {
  const isPending = useHasPendingRequests();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isPending) {
      if (isVisible) {
        return;
      }

      const timer = setTimeout(() => setIsVisible(true), delayMs);

      return () => clearTimeout(timer);
    }

    if (!isVisible) {
      return;
    }

    const timer = setTimeout(() => setIsVisible(false), minVisibleMs);

    return () => clearTimeout(timer);
  }, [isPending, isVisible, delayMs, minVisibleMs]);

  return isVisible;
}
