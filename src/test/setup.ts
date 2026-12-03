import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";

import { server } from "./msw/server";

declare global {
  /** Прапорець React: без нього act(...) у тестах попереджає. */
  // eslint-disable-next-line no-var
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

beforeAll(() => {
  // Будь-який запит без обробника — помилка: тест не має ходити в мережу.
  server.listen({ onUnhandledFrame: "error" });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();

  // У node-середовищі localStorage немає — це нормально для утилітних тестів.
  if (typeof localStorage !== "undefined") {
    localStorage.clear();
  }
});

afterAll(() => {
  server.close();
});
