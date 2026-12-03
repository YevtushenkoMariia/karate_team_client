import { describe, expect, it } from "vitest";

import { KarateLevel, karateLevelConvertor } from "./karateLevel";
import {
  SPORTSMAN_STATUS_OPTIONS,
  SportsmanStatus,
  sportsmanStatusConvertor,
} from "./sportsmanStatus";

describe("karateLevelConvertor", () => {
  it("перетворює назви enum у підпис для користувача", () => {
    expect(karateLevelConvertor(KarateLevel.KYU_9)).toBe("9 Kyu");
    expect(karateLevelConvertor(KarateLevel.KYU_0)).toBe("0 Kyu");
    expect(karateLevelConvertor(KarateLevel.DAN_10)).toBe("10 Dan");
  });

  it("показує прочерк, коли рівня немає", () => {
    expect(karateLevelConvertor(null)).toBe("—");
    expect(karateLevelConvertor(undefined)).toBe("—");
  });
});

describe("sportsmanStatusConvertor", () => {
  it("перекладає всі статуси", () => {
    expect(sportsmanStatusConvertor(SportsmanStatus.JUST_TRAIN)).toBe(
      "Тренуюсь",
    );
    expect(sportsmanStatusConvertor(SportsmanStatus.RESERVE)).toBe(
      "Резерв збірної",
    );
    expect(sportsmanStatusConvertor(SportsmanStatus.NATIONAL_TEAM)).toBe(
      "Збірник",
    );
  });

  it("показує прочерк, коли статусу немає", () => {
    expect(sportsmanStatusConvertor(null)).toBe("—");
  });
});

describe("SPORTSMAN_STATUS_OPTIONS", () => {
  it("містить усі статуси з підписами з довідника", () => {
    expect(SPORTSMAN_STATUS_OPTIONS).toEqual([
      { value: "JUST_TRAIN", label: "Тренуюсь" },
      { value: "RESERVE", label: "Резерв збірної" },
      { value: "NATIONAL_TEAM", label: "Збірник" },
    ]);
  });
});
