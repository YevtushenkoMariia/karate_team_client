import { describe, expect, it } from "vitest";

import { KarateLevel } from "../types/karate_level";
import { SportsmanStatus } from "../types/sportsmanStatus.types";
import { karateLevelConvertor, sportsmeStatusConvertor } from "./sportsmen";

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

describe("sportsmeStatusConvertor", () => {
  it("перекладає всі статуси", () => {
    expect(sportsmeStatusConvertor(SportsmanStatus.JUST_TRAIN)).toBe(
      "Тренуюсь",
    );
    expect(sportsmeStatusConvertor(SportsmanStatus.RESERVE)).toBe(
      "Резерв збірної",
    );
    expect(sportsmeStatusConvertor(SportsmanStatus.NATIONAL_TEAM)).toBe(
      "Збірник",
    );
  });

  it("показує прочерк, коли статусу немає", () => {
    expect(sportsmeStatusConvertor(null)).toBe("—");
  });
});
