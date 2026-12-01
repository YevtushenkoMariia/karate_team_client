import type { ZodType } from "zod";

/**
 * Помилка контракту: сервер відповів 2xx, але тіло не відповідає схемі.
 * Повідомлення українською, щоб getErrorMessage показав його користувачу.
 */
export class ApiContractError extends Error {
  constructor(context: string) {
    super(`Сервер повернув неочікувані дані (${context})`);
    this.name = "ApiContractError";
  }
}

/**
 * Перевіряє відповідь API схемою й повертає типізовані дані.
 * Невідомі поля відсікаються, тому далі по коду їх не існує.
 */
export function parseApiResponse<T>(
  schema: ZodType<T>,
  payload: unknown,
  context: string,
): T {
  const result = schema.safeParse(payload);

  if (!result.success) {
    throw new ApiContractError(context);
  }

  return result.data;
}
