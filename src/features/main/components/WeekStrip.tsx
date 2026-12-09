import clsx from "clsx";

import { getWeekDays } from "../utils/week";

type WeekStripProps = {
  today: Date;
};

/**
 * Смужка поточного тижня. Дати рахуються на клієнті, тому вона працює
 * без бекенду й уже зараз показує, у якому ми дні. Коли з'явиться
 * розклад, під числами стануть позначки тренувань.
 */
export default function WeekStrip({ today }: WeekStripProps) {
  const days = getWeekDays(today);

  return (
    <ul className="flex justify-between gap-1">
      {days.map((day) => (
        <li key={day.iso} className="flex-1">
          <div
            className={clsx(
              "flex flex-col items-center gap-1 rounded-xl py-2",
              day.isToday && "bg-(--avatar-bg)",
            )}
          >
            <span className="text-label">{day.label}</span>
            <time
              dateTime={day.iso}
              className={clsx(
                "text-small-bold",
                day.isToday ? "text-(--red)" : "text-(--black)",
              )}
            >
              {day.dayOfMonth}
            </time>
            {/* Сьогодні позначене і кольором, і текстом: кольору самого
                по собі недостатньо. */}
            {day.isToday && <span className="sr-only">сьогодні</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
