export function formatMembersCount(count: number): string {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${count} учасник`;
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} учасники`;
  }

  return `${count} учасників`;
}

function isValidISODate(date: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) {
    return false;
  }

  const [, year, month, day] = match;
  const parsedDate = new Date(
    Date.UTC(Number(year), Number(month) - 1, Number(day)),
  );

  return (
    parsedDate.getUTCFullYear() === Number(year) &&
    parsedDate.getUTCMonth() === Number(month) - 1 &&
    parsedDate.getUTCDate() === Number(day)
  );
}

export function toDateInputValue(date: string | null | undefined): string {
  if (!date) {
    return "";
  }

  const dateValue = date.slice(0, 10);
  if (!isValidISODate(dateValue)) {
    throw new RangeError(`Invalid birth date: ${date}`);
  }

  return dateValue;
}

/**
 * Дата для API: сервер очікує `format: "date"` (YYYY-MM-DD),
 * тому повертаємо перевірений рядок, а не повний ISO-datetime.
 * `undefined` означає «поле не передаємо».
 */
export function toApiDate(date: string | null | undefined): string | undefined {
  if (!date) {
    return undefined;
  }

  if (!isValidISODate(date)) {
    throw new RangeError(`Invalid birth date: ${date}`);
  }

  return date;
}

export function formatDateForView(date: string | null | undefined): string {
  if (!date) {
    return "—";
  }

  const dateValue = toDateInputValue(date);
  const [year, month, day] = dateValue.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString("uk-UA");
}
