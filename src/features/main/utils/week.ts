/** День тижня для смужки на головній. */
export type WeekDay = {
  /** Ключ і значення для `dateTime`: 2026-12-09. */
  iso: string;
  /** Коротка назва: Пн, Вт, … */
  label: string;
  /** Число місяця. */
  dayOfMonth: number;
  isToday: boolean;
};

/**
 * Підписи задані списком, а не через Intl: вони коротші за будь-який
 * локальний формат і однакові в усіх середовищах. Тиждень починається з
 * понеділка, як у розкладі тренувань.
 */
const WEEKDAY_LABELS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"] as const;

function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}

/** Понеділок того тижня, у який потрапляє `today`. */
function startOfWeek(today: Date): Date {
  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  // getDay(): 0 — неділя, тому неділя відходить на шість днів назад.
  const shift = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - shift);

  return monday;
}

/** Сім днів тижня, у якому стоїть `today`. */
export function getWeekDays(today: Date): WeekDay[] {
  const monday = startOfWeek(today);
  const todayIso = toIsoDate(today);

  return WEEKDAY_LABELS.map((label, index) => {
    const date = new Date(
      monday.getFullYear(),
      monday.getMonth(),
      monday.getDate() + index,
    );
    const iso = toIsoDate(date);

    return {
      iso,
      label,
      dayOfMonth: date.getDate(),
      isToday: iso === todayIso,
    };
  });
}

/** «Вівторок, 9 грудня» — дата словами, з великої літери. */
export function formatToday(today: Date): string {
  const text = today.toLocaleDateString("uk-UA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return text.charAt(0).toUpperCase() + text.slice(1);
}
