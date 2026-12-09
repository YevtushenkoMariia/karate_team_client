/** @vitest-environment happy-dom */
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/renderWithProviders";

import UiIdentity from "./UiIdentity";

/**
 * Еталон стилю — жива сторінка: вона показує справжні компоненти, тому
 * ламається разом із ними. Цей тест ловить саме це, зокрема залежність
 * від провайдерів (тости), якої в інших сторінок немає.
 */
describe("UiIdentity", () => {
  it("показує всі розділи каталогу", () => {
    renderWithProviders(<UiIdentity />);

    for (const title of [
      "Кольорова палітра",
      "Типографіка",
      "Кнопки та стани",
      "Поля введення",
      "Картки та контейнери",
      "Каркас сторінки",
      "Стани екрана",
      "Іконки",
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name: title }),
      ).toBeInTheDocument();
    }
  });

  it("показує зразки станів помилки й порожнього екрана", () => {
    renderWithProviders(<UiIdentity />);

    expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);
    expect(screen.getByText("У вас ще немає груп")).toBeInTheDocument();
    expect(screen.getByText("У розробці")).toBeInTheDocument();
  });

  it("показує ранги кю і дан", () => {
    renderWithProviders(<UiIdentity />);

    expect(screen.getByText("3 Kyu")).toBeInTheDocument();
    expect(screen.getByText("2 Dan")).toBeInTheDocument();
  });

  it("викликає тост помилки з каталогу", async () => {
    renderWithProviders(<UiIdentity />);

    await userEvent.click(
      screen.getByRole("button", { name: "Показати тост" }),
    );

    expect(
      await screen.findByText("Не вдалося зберегти зміни"),
    ).toBeInTheDocument();
  });
});
