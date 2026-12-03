/** @vitest-environment happy-dom */
import { beforeEach, describe, expect, it } from "vitest";

import { createJwt } from "@/test/jwt";

import { TOKEN_KEY, USER_KEY } from "../constants/auth.constants";
import type { StoredUserData } from "../types/auth.types";

import { authStorage } from "./authStorage";

const USER: StoredUserData = {
  id: "11111111-1111-1111-1111-111111111111",
  role: "SPORTSMAN",
  name: "Марія",
  surname: "Євтушенко",
};

describe("authStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("зберігає й читає токен і користувача", () => {
    authStorage.setToken("token");
    authStorage.setUser(USER);

    expect(authStorage.getToken()).toBe("token");
    expect(authStorage.getUser()).toEqual(USER);
  });

  it("повертає null, якщо користувач у сховищі зіпсований", () => {
    localStorage.setItem(USER_KEY, "{not json");

    expect(authStorage.getUser()).toBeNull();
  });

  it("clear прибирає і токен, і користувача", () => {
    authStorage.setToken("token");
    authStorage.setUser(USER);

    authStorage.clear();

    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(localStorage.getItem(USER_KEY)).toBeNull();
  });

  describe("getSession", () => {
    it("віддає сесію з живим токеном", () => {
      const token = createJwt(60 * 60);
      authStorage.setToken(token);
      authStorage.setUser(USER);

      expect(authStorage.getSession()).toEqual({ token, user: USER });
    });

    it("чистить сховище, якщо токен протермінований", () => {
      authStorage.setToken(createJwt(-60));
      authStorage.setUser(USER);

      expect(authStorage.getSession()).toEqual({ token: null, user: null });
      expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
      expect(localStorage.getItem(USER_KEY)).toBeNull();
    });

    it("віддає порожню сесію, коли токена немає", () => {
      expect(authStorage.getSession()).toEqual({ token: null, user: null });
    });
  });
});
