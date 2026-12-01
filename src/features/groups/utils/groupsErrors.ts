/**
 * Бракує даних, щоб узагалі зробити запит (немає користувача або групи).
 * Це помилка, а не «нічого не знайдено», тому UI має показати її,
 * а не порожній список.
 */
export class MissingGroupContextError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MissingGroupContextError";
  }
}
