import { describe, expect, it } from "vitest";

import {
  formatDateForView,
  formatMembersCount,
  toApiDate,
  toDateInputValue,
} from "./dataFormatter";

describe("formatMembersCount", () => {
  it("узгоджує форму слова з числом", () => {
    expect(formatMembersCount(1)).toBe("1 учасник");
    expect(formatMembersCount(3)).toBe("3 учасники");
    expect(formatMembersCount(5)).toBe("5 учасників");
    expect(formatMembersCount(11)).toBe("11 учасників");
    expect(formatMembersCount(22)).toBe("22 учасники");
    expect(formatMembersCount(0)).toBe("0 учасників");
  });
});

describe("toDateInputValue", () => {
  it("обрізає ISO-дату до YYYY-MM-DD", () => {
    expect(toDateInputValue("1990-05-17T00:00:00.000Z")).toBe("1990-05-17");
  });

  it("повертає порожній рядок для null і undefined", () => {
    expect(toDateInputValue(null)).toBe("");
    expect(toDateInputValue(undefined)).toBe("");
  });

  it("кидає помилку на некоректну дату", () => {
    expect(() => toDateInputValue("abc")).toThrow(RangeError);
    expect(() => toDateInputValue("1990-02-31")).toThrow(RangeError);
  });
});

describe("toApiDate", () => {
  it("повертає дату у форматі, якого чекає сервер", () => {
    expect(toApiDate("2005-01-09")).toBe("2005-01-09");
  });

  it("повертає undefined, коли поле не заповнене", () => {
    expect(toApiDate("")).toBeUndefined();
    expect(toApiDate(null)).toBeUndefined();
  });

  it("не пропускає некоректну дату далі в запит", () => {
    expect(() => toApiDate("09.01.2005")).toThrow(RangeError);
  });
});

describe("formatDateForView", () => {
  it("показує дату в українському форматі", () => {
    expect(formatDateForView("2005-01-09T00:00:00.000Z")).toBe("09.01.2005");
  });

  it("показує прочерк, коли дати немає", () => {
    expect(formatDateForView(null)).toBe("—");
  });
});
