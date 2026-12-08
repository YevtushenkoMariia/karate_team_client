/**
 * Бракує даних, щоб узагалі зробити запит (немає користувача, ролі
 * чи ідентифікатора). Це помилка, а не «нічого не знайдено»:
 * сервіси кидають її замість того, щоб повертати null або [].
 */
export class MissingContextError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MissingContextError";
  }
}

export const MISSING_USER = "Не вдалося визначити користувача";
export const MISSING_ROLE = "Не вдалося визначити роль користувача";
export const MISSING_GROUP = "Не вдалося визначити групу";
