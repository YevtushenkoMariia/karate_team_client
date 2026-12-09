/**
 * Відповідає enum karate_level_type на бекенді.
 * API віддає й приймає саме назви варіантів (KYU_9), а не значення
 * колонки в БД (9_KYU), тому тут використовуються назви варіантів.
 * KYU_0 на бекенді існує: karate_level_type.KYU_0 @map("0_KYU").
 */
export const KarateLevel = {
  KYU_0: "KYU_0",
  KYU_10: "KYU_10",
  KYU_9: "KYU_9",
  KYU_8: "KYU_8",
  KYU_7: "KYU_7",
  KYU_6: "KYU_6",
  KYU_5: "KYU_5",
  KYU_4: "KYU_4",
  KYU_3: "KYU_3",
  KYU_2: "KYU_2",
  KYU_1: "KYU_1",

  DAN_1: "DAN_1",
  DAN_2: "DAN_2",
  DAN_3: "DAN_3",
  DAN_4: "DAN_4",
  DAN_5: "DAN_5",
  DAN_6: "DAN_6",
  DAN_7: "DAN_7",
  DAN_8: "DAN_8",
  DAN_9: "DAN_9",
  DAN_10: "DAN_10",
} as const;

export type KarateLevel = (typeof KarateLevel)[keyof typeof KarateLevel];

export const KARATE_LEVEL_OPTIONS = Object.values(KarateLevel);

/** Назва варіанта enum → підпис для користувача (KYU_9 → «9 Kyu»). */
export function karateLevelConvertor(
  level: KarateLevel | null | undefined,
): string {
  if (!level) return "—";

  const [type, rank] = level.split("_");

  if (!rank || !type) return level;

  const normalizedType = type === "KYU" ? "Kyu" : type === "DAN" ? "Dan" : type;

  return `${rank} ${normalizedType}`;
}

/**
 * Дан — майстерський ступінь, кю — учнівський. Це єдиний поділ рангів,
 * однаковий у всіх федераціях, тому інтерфейс спирається саме на нього,
 * а не на кольори поясів, які різняться від школи до школи.
 */
export function isDanLevel(level: KarateLevel | null | undefined): boolean {
  return Boolean(level?.startsWith("DAN"));
}
