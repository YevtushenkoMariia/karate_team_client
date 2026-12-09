import { describe, expect, it } from "vitest";

import {
  buildSupportMailto,
  buildSupportMessage,
  collectDiagnostics,
  formatDiagnostics,
  type SupportDiagnostics,
} from "./support";

const DIAGNOSTICS: SupportDiagnostics = {
  occurredAt: "2026-12-08T10:00:00.000Z",
  page: "/groups",
  role: "COACH",
  userId: "user-1",
  browser: "TestBrowser/1.0",
  viewport: "1280×800",
  apiUrl: "http://localhost:4000",
};

describe("buildSupportMessage", () => {
  it("додає тип звернення в тему й опис у тіло", () => {
    const { subject, body } = buildSupportMessage({
      category: "ERROR",
      subject: "Не зберігається профіль",
      description: "Натискаю «Зберегти» — нічого не відбувається",
    });

    expect(subject).toBe("[Karate Team] Не зберігається профіль");
    expect(body).toContain("Тип звернення: Помилка в застосунку");
    expect(body).toContain("Натискаю «Зберегти»");
  });

  it("підставляє тип звернення, коли тему не заповнили", () => {
    const { subject } = buildSupportMessage({
      category: "QUESTION",
      subject: "   ",
      description: "Як приєднатися до групи?",
    });

    expect(subject).toBe("[Karate Team] Питання");
  });

  it("пропускає порожні блоки", () => {
    const { body } = buildSupportMessage({
      category: "SUGGESTION",
      subject: "Ідея",
      description: "Додати темну тему",
      steps: "   ",
    });

    expect(body).not.toContain("Як відтворити");
    expect(body).not.toContain("Технічні дані");
  });

  it("додає кроки, текст помилки й технічні дані, коли вони є", () => {
    const { body } = buildSupportMessage(
      {
        category: "ERROR",
        subject: "Помилка",
        description: "Опис",
        steps: "1) відкрити групи",
        errorMessage: "TypeError: x is not a function",
      },
      DIAGNOSTICS,
    );

    expect(body).toContain("Як відтворити:\n1) відкрити групи");
    expect(body).toContain("TypeError: x is not a function");
    expect(body).toContain("Сторінка: /groups");
    expect(body).toContain("Роль: COACH");
  });
});

describe("formatDiagnostics", () => {
  it("лишає лише заповнені поля", () => {
    const formatted = formatDiagnostics({ ...DIAGNOSTICS, userId: undefined });

    expect(formatted).toContain("Браузер: TestBrowser/1.0");
    expect(formatted).not.toContain("ID користувача");
  });
});

describe("collectDiagnostics", () => {
  it("працює без браузера (node-середовище)", () => {
    const diagnostics = collectDiagnostics({ role: "ADMIN" });

    expect(diagnostics.role).toBe("ADMIN");
    expect(diagnostics.occurredAt).not.toBe("");
  });
});

describe("buildSupportMailto", () => {
  it("кодує тему й тіло та ставить пробіл як %20", () => {
    const url = buildSupportMailto("support@example.com", {
      subject: "[Karate Team] Тема листа",
      body: "рядок один\nрядок два",
    });

    expect(url.startsWith("mailto:support@example.com?")).toBe(true);
    expect(url).not.toContain("+");
    expect(url).toContain("%20");

    const params = new URL(url).searchParams;
    expect(params.get("body")).toBe("рядок один\nрядок два");
  });

  it("обрізає задовге тіло, щоб поштовий клієнт не загубив лист", () => {
    const url = buildSupportMailto("support@example.com", {
      subject: "Тема",
      body: "я".repeat(5000),
    });

    const body = new URL(url).searchParams.get("body") ?? "";
    expect(body.length).toBeLessThan(5000);
    expect(body).toContain("лист обрізано");
  });
});
