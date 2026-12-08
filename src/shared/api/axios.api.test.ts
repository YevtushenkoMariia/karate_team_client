/** @vitest-environment happy-dom */
import { http, HttpResponse } from "msw";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { authStorage } from "@/shared/services/authStorage";
import { createJwt } from "@/test/jwt";
import { server } from "@/test/msw/server";

import api from "./axios.api";
import { resetRefreshState, SessionExpiredError } from "./authSession";
import { requestActivity } from "./requestActivity";

const PROFILE_URL = "/api/v1/me/profile";
const REFRESH_URL = "/api/v1/auth/refresh";

type Counters = { refresh: number; profile: number };

/** Профіль віддається лише на свіжий токен; refresh — лише на валідний. */
function mockApi(options: { validRefreshToken: string | null }): Counters {
  const counters: Counters = { refresh: 0, profile: 0 };

  server.use(
    http.post(REFRESH_URL, async ({ request }) => {
      counters.refresh += 1;

      const body = (await request.json()) as { refreshToken?: string };

      if (body.refreshToken !== options.validRefreshToken) {
        return HttpResponse.json({ message: "Invalid token" }, { status: 401 });
      }

      // Строк інший, ніж у токенів тестів, щоб новий токен точно
      // відрізнявся від старого рядком.
      return HttpResponse.json({
        token: createJwt(7200),
        refreshToken: "refresh-2",
      });
    }),
    http.get(PROFILE_URL, ({ request }) => {
      counters.profile += 1;

      const header = request.headers.get("Authorization");

      if (!header) {
        return HttpResponse.json({ message: "No token" }, { status: 401 });
      }

      return HttpResponse.json({ authorization: header });
    }),
  );

  return counters;
}

describe("api interceptors", () => {
  beforeEach(() => {
    localStorage.clear();
    resetRefreshState();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("додає живий токен у заголовок і нічого не оновлює", async () => {
    const token = createJwt(3600);
    authStorage.setTokens({ token, refreshToken: "refresh-1" });
    const counters = mockApi({ validRefreshToken: "refresh-1" });

    const response = await api.get(PROFILE_URL);

    expect(response.data.authorization).toBe(`Bearer ${token}`);
    expect(counters.refresh).toBe(0);
  });

  it("обмінює пару токенів до запиту, якщо access протермінований", async () => {
    authStorage.setTokens({
      token: createJwt(-10),
      refreshToken: "refresh-1",
    });
    const counters = mockApi({ validRefreshToken: "refresh-1" });

    const response = await api.get(PROFILE_URL);

    expect(counters.refresh).toBe(1);
    expect(response.data.authorization).toBe(
      `Bearer ${authStorage.getToken()}`,
    );
    expect(authStorage.getRefreshToken()).toBe("refresh-2");
  });

  it("обмінює пару один раз на кілька паралельних запитів", async () => {
    authStorage.setTokens({
      token: createJwt(-10),
      refreshToken: "refresh-1",
    });
    const counters = mockApi({ validRefreshToken: "refresh-1" });

    await Promise.all([
      api.get(PROFILE_URL),
      api.get(PROFILE_URL),
      api.get(PROFILE_URL),
    ]);

    expect(counters.refresh).toBe(1);
  });

  it("завершує сесію, якщо сервер відхилив refresh-токен", async () => {
    authStorage.setTokens({
      token: createJwt(-10),
      refreshToken: "revoked",
    });
    mockApi({ validRefreshToken: "refresh-1" });

    await expect(api.get(PROFILE_URL)).rejects.toThrow(SessionExpiredError);
    expect(authStorage.getToken()).toBeNull();
    expect(authStorage.getRefreshToken()).toBeNull();
  });

  it("повторює запит один раз після 401 від сервера", async () => {
    const token = createJwt(3600);
    authStorage.setTokens({ token, refreshToken: "refresh-1" });
    const counters = mockApi({ validRefreshToken: "refresh-1" });

    // Сервер вважає токен недійсним, хоч за exp він ще живий.
    server.use(
      http.get(PROFILE_URL, ({ request }) => {
        counters.profile += 1;

        if (request.headers.get("Authorization") === `Bearer ${token}`) {
          return HttpResponse.json({ message: "Expired" }, { status: 401 });
        }

        return HttpResponse.json({
          authorization: request.headers.get("Authorization"),
        });
      }),
    );

    const response = await api.get(PROFILE_URL);

    expect(counters.refresh).toBe(1);
    expect(counters.profile).toBe(2);
    expect(response.data.authorization).toBe(
      `Bearer ${authStorage.getToken()}`,
    );
  });

  it("не повторює запит двічі, якщо 401 лишається", async () => {
    authStorage.setTokens({
      token: createJwt(3600),
      refreshToken: "refresh-1",
    });
    const counters = mockApi({ validRefreshToken: "refresh-1" });

    server.use(
      http.get(PROFILE_URL, () => {
        counters.profile += 1;

        return HttpResponse.json({ message: "Expired" }, { status: 401 });
      }),
    );

    await expect(api.get(PROFILE_URL)).rejects.toMatchObject({
      response: { status: 401 },
    });
    expect(counters.profile).toBe(2);
    expect(authStorage.getToken()).toBeNull();
  });

  describe("лічильник активних запитів", () => {
    it("рахує запит у повітрі й обнуляється після відповіді", async () => {
      authStorage.setTokens({ token: createJwt(3600), refreshToken: "r" });
      mockApi({ validRefreshToken: "r" });

      let countDuringRequest = 0;

      server.use(
        http.get(PROFILE_URL, () => {
          // Поки сервер «думає», лічильник має бачити цей запит.
          countDuringRequest = requestActivity.getPendingCount();

          return HttpResponse.json({ authorization: "ok" });
        }),
      );

      expect(requestActivity.getPendingCount()).toBe(0);

      await api.get(PROFILE_URL);

      expect(countDuringRequest).toBe(1);
      expect(requestActivity.getPendingCount()).toBe(0);
    });

    it("обнуляється і після помилки", async () => {
      authStorage.setTokens({ token: createJwt(3600), refreshToken: "r" });
      mockApi({ validRefreshToken: "r" });

      server.use(
        http.get(PROFILE_URL, () =>
          HttpResponse.json({ message: "Boom" }, { status: 500 }),
        ),
      );

      await expect(api.get(PROFILE_URL)).rejects.toMatchObject({
        response: { status: 500 },
      });
      expect(requestActivity.getPendingCount()).toBe(0);
    });
  });
});
