import { describe, expect, it } from "vitest";

import { APP_ROUTES, MOBILE_TAB_LIMIT } from "../constants/routes";

import { getMobileTabs, getNavItems, getNavTitle } from "./navigation";

describe("getNavItems", () => {
  it("віддає порожній список без ролі", () => {
    expect(getNavItems(undefined, APP_ROUTES)).toEqual([]);
  });

  it("не показує спортсмену розділ «Спортсмени»", () => {
    const ids = getNavItems("SPORTSMAN", APP_ROUTES).map((item) => item.id);

    expect(ids).not.toContain("sportsmens");
    expect(ids).toContain("groups");
  });

  it("показує тренеру розділ «Спортсмени»", () => {
    const ids = getNavItems("COACH", APP_ROUTES).map((item) => item.id);

    expect(ids).toContain("sportsmens");
  });

  it("показує UI Identity лише адміністратору", () => {
    const adminIds = getNavItems("ADMIN", APP_ROUTES).map((item) => item.id);
    const coachIds = getNavItems("COACH", APP_ROUTES).map((item) => item.id);
    const sportsmanIds = getNavItems("SPORTSMAN", APP_ROUTES).map(
      (item) => item.id,
    );

    expect(adminIds).toContain("uiIdentity");
    expect(coachIds).not.toContain("uiIdentity");
    expect(sportsmanIds).not.toContain("uiIdentity");
  });

  it("не показує маршрути без підпису (деталі групи)", () => {
    const ids = getNavItems("ADMIN", APP_ROUTES).map((item) => item.id);

    expect(ids).not.toContain("groupInfo");
  });
});

describe("getMobileTabs", () => {
  it("віддає порожній список без ролі", () => {
    expect(getMobileTabs(undefined, APP_ROUTES)).toEqual([]);
  });

  it("не бере більше розділів, ніж уміщує панель", () => {
    expect(getMobileTabs("ADMIN", APP_ROUTES)).toHaveLength(MOBILE_TAB_LIMIT);
  });

  it("дає спортсмену «Статистику» на четвертому місці", () => {
    const ids = getMobileTabs("SPORTSMAN", APP_ROUTES).map((item) => item.id);

    expect(ids).toEqual(["home", "plans", "groups", "statistics"]);
  });

  it("дає тренеру «Спортсменів» замість «Статистики»", () => {
    const ids = getMobileTabs("COACH", APP_ROUTES).map((item) => item.id);

    expect(ids).toEqual(["home", "plans", "groups", "sportsmens"]);
  });
});

describe("getNavTitle", () => {
  it("знаходить назву за точним шляхом", () => {
    expect(getNavTitle("/profile", APP_ROUTES)).toBe("Профіль");
  });

  it("знаходить назву для вкладеного шляху", () => {
    expect(getNavTitle("/groups/42", APP_ROUTES)).toBe("Групи");
  });

  it("повертає «Головна» для невідомого шляху", () => {
    expect(getNavTitle("/unknown", APP_ROUTES)).toBe("Головна");
  });
});
