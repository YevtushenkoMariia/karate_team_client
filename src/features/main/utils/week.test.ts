import { describe, expect, it } from "vitest";

import { formatToday, getWeekDays } from "./week";

describe("getWeekDays", () => {
  it("починає тиждень з понеділка", () => {
    // 9 грудня 2026 — середа.
    const days = getWeekDays(new Date(2026, 11, 9));

    expect(days).toHaveLength(7);
    expect(days[0].label).toBe("Пн");
    expect(days[0].iso).toBe("2026-12-07");
    expect(days[6].iso).toBe("2026-12-13");
  });

  it("відносить неділю до тижня, що минає, а не до наступного", () => {
    // 13 грудня 2026 — неділя.
    const days = getWeekDays(new Date(2026, 11, 13));

    expect(days[0].iso).toBe("2026-12-07");
    expect(days[6].isToday).toBe(true);
  });

  it("позначає сьогодні рівно один день", () => {
    const days = getWeekDays(new Date(2026, 11, 9));

    expect(days.filter((day) => day.isToday)).toHaveLength(1);
    expect(days.find((day) => day.isToday)?.dayOfMonth).toBe(9);
  });

  it("переходить через межу місяця", () => {
    // 1 січня 2027 — п'ятниця, тиждень починається 28 грудня.
    const days = getWeekDays(new Date(2027, 0, 1));

    expect(days[0].iso).toBe("2026-12-28");
    expect(days[4].iso).toBe("2027-01-01");
  });
});

describe("formatToday", () => {
  it("пише дату словами з великої літери", () => {
    expect(formatToday(new Date(2026, 11, 9))).toMatch(/^[А-ЯІЇЄҐ]/);
    expect(formatToday(new Date(2026, 11, 9))).toContain("грудня");
  });
});
