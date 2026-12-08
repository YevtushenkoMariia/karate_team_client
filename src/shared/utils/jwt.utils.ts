type JwtPayload = {
  exp?: number;
};

/**
 * Читає payload JWT без перевірки підпису — підпис перевіряє сервер,
 * клієнту потрібен лише строк дії, щоб не ходити з мертвим токеном.
 */
export function decodeJwtPayload(token: string): JwtPayload | null {
  const payload = token.split(".")[1];

  if (!payload) {
    return null;
  }

  try {
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const parsed: unknown = JSON.parse(atob(normalized));

    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    return parsed as JwtPayload;
  } catch {
    return null;
  }
}

/** Запас у секундах, щоб не відправляти токен, який помре в дорозі. */
const EXPIRY_SKEW_SECONDS = 5;

export function isTokenExpired(token: string | null | undefined): boolean {
  if (!token) {
    return true;
  }

  const payload = decodeJwtPayload(token);

  if (!payload || typeof payload.exp !== "number") {
    // Токен без exp не вважаємо протермінованим — вирішить сервер (401).
    return false;
  }

  return payload.exp * 1000 <= Date.now() + EXPIRY_SKEW_SECONDS * 1000;
}
