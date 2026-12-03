/** @vitest-environment happy-dom */
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";

import { authStorage } from "@/shared/services/authStorage";
import { LOGGED_IN_USER, VALID_PASSWORD } from "@/test/msw/handlers";
import { renderWithProviders } from "@/test/renderWithProviders";

import LoginForm from "./LoginForm";

function renderLoginForm() {
  return renderWithProviders(
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/home" element={<p>Головна сторінка</p>} />
    </Routes>,
  );
}

async function fillForm(password: string) {
  await userEvent.type(
    screen.getByPlaceholderText("Електронна пошта"),
    "mariia@example.com",
  );
  await userEvent.type(screen.getByPlaceholderText("Пароль"), password);
  await userEvent.click(screen.getByRole("button", { name: "Увійти" }));
}

describe("LoginForm", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("зберігає сесію і переходить на головну після успішного входу", async () => {
    renderLoginForm();

    await fillForm(VALID_PASSWORD);

    await waitFor(() => {
      expect(screen.getByText("Головна сторінка")).toBeInTheDocument();
    });

    expect(authStorage.getToken()).toBe("test-token");
    // Схема лишає тільки потрібні поля — email і status із відповіді відсіяні.
    expect(authStorage.getUser()).toEqual(LOGGED_IN_USER);
  });

  it("показує зрозумілу помилку, коли пароль неправильний", async () => {
    renderLoginForm();

    await fillForm("wrong-password");

    expect(
      await screen.findByText("Неправильна електронна пошта або пароль"),
    ).toBeInTheDocument();
    expect(authStorage.getToken()).toBeNull();
  });

  it("перемикає видимість пароля", async () => {
    renderLoginForm();

    const password = screen.getByPlaceholderText("Пароль");
    expect(password).toHaveAttribute("type", "password");

    await userEvent.click(
      screen.getByRole("button", { name: "Показати пароль" }),
    );

    expect(password).toHaveAttribute("type", "text");
  });
});
