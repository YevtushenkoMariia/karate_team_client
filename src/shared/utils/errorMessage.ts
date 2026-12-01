import axios from "axios";

function isCyrillicMessage(message: string): boolean {
  return /[\u0400-\u04FF]/.test(message);
}

export function removeTrailingPeriod(message: string): string {
  return message.replace(/\.+\s*$/, "");
}

export function getRateLimitMessage(message?: string): string | undefined {
  const normalizedMessage = message?.toLowerCase() ?? "";
  const isRateLimited =
    /too many|rate.?limit|attempt.{0,30}limit|limit.{0,30}attempt|try again later|retry after|limit.{0,30}exceed|exceed.{0,30}limit|забагато спроб|ліміт спроб|перевищено ліміт/.test(
      normalizedMessage,
    );

  if (!isRateLimited) {
    return undefined;
  }

  const attemptsAreLimited = /attempt|login|sign.?in|вход|спроб/.test(
    normalizedMessage,
  );
  const limitLabel = attemptsAreLimited ? "спроб входу" : "запитів";
  const timeMatch = normalizedMessage.match(
    /(?:in|after|wait|через)\s*(\d+)\s*(seconds?|secs?|minutes?|mins?|секунд(?:и|у)?|хвилин(?:и|у)?)/,
  );

  if (timeMatch) {
    const [, amount, unit] = timeMatch;
    const isMinutes = /min|хвилин/.test(unit);
    const duration = isMinutes
      ? `${amount} хв`
      : Number(amount) >= 60
        ? `${Math.ceil(Number(amount) / 60)} хв`
        : `${amount} с`;

    return `Перевищено ліміт ${limitLabel}. Спробуйте ще раз через ${duration}`;
  }

  return `Перевищено ліміт ${limitLabel}. Зачекайте трохи та спробуйте ще раз`;
}

export function getErrorMessage(
  error: unknown,
  fallback: string,
  rateLimitFallback = "Перевищено ліміт запитів. Зачекайте трохи та спробуйте ще раз",
): string {
  if (axios.isAxiosError(error)) {
    const responseData: unknown = error.response?.data;
    const responseMessage =
      responseData &&
      typeof responseData === "object" &&
      "message" in responseData &&
      typeof responseData.message === "string"
        ? responseData.message
        : undefined;
    const rateLimitMessage = getRateLimitMessage(responseMessage);

    if (error.response?.status === 429) {
      return rateLimitMessage ?? rateLimitFallback;
    }

    if (rateLimitMessage) {
      return rateLimitMessage;
    }

    if (
      responseMessage &&
      responseMessage.trim()
    ) {
      return isCyrillicMessage(responseMessage)
        ? removeTrailingPeriod(responseMessage)
        : fallback;
    }

    return fallback;
  }

  if (error instanceof Error && error.message.trim()) {
    const rateLimitMessage = getRateLimitMessage(error.message);
    if (rateLimitMessage) {
      return rateLimitMessage;
    }

    return isCyrillicMessage(error.message)
      ? removeTrailingPeriod(error.message)
      : fallback;
  }

  return fallback;
}
