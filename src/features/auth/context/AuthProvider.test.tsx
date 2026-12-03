/** @vitest-environment happy-dom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { act } from "react";
import { beforeEach, describe, expect, it } from "vitest";

import { USER_UPDATED_EVENT } from "@/shared/constants/auth.constants";
import { authStorage } from "@/shared/services/authStorage";
import type { StoredUserData } from "@/shared/types/auth.types";
import { createJwt } from "@/test/jwt";

import { useAuth } from "../hooks/useAuth";

import { AuthProvider } from "./AuthProvider";

const USER: StoredUserData = {
  id: "11111111-1111-1111-1111-111111111111",
  role: "SPORTSMAN",
  name: "Марія",
  surname: "Євтушенко",
};

function AuthProbe() {
  const { user, isAuthenticated, login, logout, updateUser } = useAuth();

  return (
    <div>
      <p data-testid="state">{isAuthenticated ? "увійшла" : "вийшла"}</p>
      <p data-testid="name">{user?.name ?? "—"}</p>
      <button type="button" onClick={() => login("new-token", USER)}>
        Увійти
      </button>
      <button type="button" onClick={logout}>
        Вийти
      </button>
      <button
        type="button"
        onClick={() => updateUser({ ...USER, name: "Оновлена" })}
      >
        Оновити
      </button>
    </div>
  );
}

function renderProvider() {
  return render(
    <AuthProvider>
      <AuthProbe />
    </AuthProvider>,
  );
}

describe("AuthProvider", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("стартує неавторизованим, коли сховище порожнє", () => {
    renderProvider();

    expect(screen.getByTestId("state")).toHaveTextContent("вийшла");
  });

  it("відновлює сесію з живим токеном", () => {
    authStorage.setToken(createJwt(3600));
    authStorage.setUser(USER);

    renderProvider();

    expect(screen.getByTestId("state")).toHaveTextContent("увійшла");
    expect(screen.getByTestId("name")).toHaveTextContent("Марія");
  });

  it("не пускає з протермінованим токеном і чистить сховище", () => {
    authStorage.setToken(createJwt(-10));
    authStorage.setUser(USER);

    renderProvider();

    expect(screen.getByTestId("state")).toHaveTextContent("вийшла");
    expect(authStorage.getToken()).toBeNull();
  });

  it("login зберігає токен і користувача", async () => {
    renderProvider();

    await userEvent.click(screen.getByRole("button", { name: "Увійти" }));

    expect(screen.getByTestId("state")).toHaveTextContent("увійшла");
    expect(authStorage.getToken()).toBe("new-token");
    expect(authStorage.getUser()).toEqual(USER);
  });

  it("logout прибирає сесію", async () => {
    authStorage.setToken(createJwt(3600));
    authStorage.setUser(USER);
    renderProvider();

    await userEvent.click(screen.getByRole("button", { name: "Вийти" }));

    expect(screen.getByTestId("state")).toHaveTextContent("вийшла");
    expect(authStorage.getToken()).toBeNull();
  });

  it("updateUser оновлює користувача, не торкаючись токена", async () => {
    authStorage.setToken(createJwt(3600));
    authStorage.setUser(USER);
    renderProvider();

    await userEvent.click(screen.getByRole("button", { name: "Оновити" }));

    expect(screen.getByTestId("name")).toHaveTextContent("Оновлена");
    expect(screen.getByTestId("state")).toHaveTextContent("увійшла");
  });

  it("синхронізується з подією USER_UPDATED_EVENT (напр. 401)", () => {
    authStorage.setToken(createJwt(3600));
    authStorage.setUser(USER);
    renderProvider();

    act(() => {
      authStorage.clear();
      window.dispatchEvent(new Event(USER_UPDATED_EVENT));
    });

    expect(screen.getByTestId("state")).toHaveTextContent("вийшла");
  });
});
