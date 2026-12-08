/** @vitest-environment happy-dom */
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/renderWithProviders";

import SupportForm from "./SupportForm";

function renderForm() {
  return renderWithProviders(<SupportForm />, { route: "/support" });
}

describe("SupportForm", () => {
  it("не дає надіслати порожнє звернення", async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole("button", { name: /Написати в підтримку/ }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /Опишіть проблему/,
    );
  });

  it("прибирає помилку, коли опис почали заповнювати", async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole("button", { name: /Написати в підтримку/ }),
    );
    expect(await screen.findByRole("alert")).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText("Опис"), "Профіль");

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("показує поле «Як відтворити» лише для помилки", async () => {
    renderForm();

    expect(screen.getByLabelText("Як відтворити")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Питання" }));

    expect(screen.queryByLabelText("Як відтворити")).not.toBeInTheDocument();
  });
});
