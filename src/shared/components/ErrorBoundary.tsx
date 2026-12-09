import { Component, type ErrorInfo, type ReactNode } from "react";

import { MESSAGES } from "../constants/messages";
import { SUPPORT_EMAIL } from "../constants/support";
import { logger } from "../utils/logger";
import {
  buildSupportMailto,
  buildSupportMessage,
  collectDiagnostics,
} from "../utils/support";

type ErrorBoundaryProps = {
  children: ReactNode;
  /** Зміна цього значення (напр. маршруту) скидає помилку. */
  resetKey?: string;
};

type ErrorBoundaryState = {
  error: Error | null;
};

/**
 * Ловить помилки рендера дочірніх компонентів, щоб застосунок
 * не падав у білий екран.
 */
export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidUpdate(previousProps: ErrorBoundaryProps) {
    if (this.state.error && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error("Unhandled render error", error, errorInfo.componentStack);
  }

  private handleRetry = () => {
    this.setState({ error: null });
  };

  /**
   * Лист у підтримку просто з екрана з помилкою: тут уже відомі і текст
   * помилки, і сторінка, тому користувачу нічого згадувати не потрібно.
   */
  private get supportMailto() {
    const { error } = this.state;

    if (!error || !SUPPORT_EMAIL) {
      return null;
    }

    return buildSupportMailto(
      SUPPORT_EMAIL,
      buildSupportMessage(
        {
          category: "ERROR",
          subject: "Сторінка не відкривається",
          description:
            "Застосунок показав екран «Щось пішло не так» замість сторінки.",
          errorMessage: error.message,
        },
        collectDiagnostics(),
      ),
    );
  }

  render() {
    if (!this.state.error) {
      return this.props.children;
    }

    return (
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <h2 className="text-section-title text-(--black)">Щось пішло не так</h2>
        <p className="text-body text-(--dark-grey)">{MESSAGES.errors.render}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={this.handleRetry}
            className="rounded-full bg-(--red) px-5 py-2.5 text-button text-(--white) transition hover:bg-(--middle-red)"
          >
            {MESSAGES.retry}
          </button>
          {this.supportMailto && (
            <a
              href={this.supportMailto}
              className="rounded-full border-2 border-(--grey) px-5 py-2.5 text-button text-(--green) transition hover:bg-(--avatar-bg)"
            >
              Написати в підтримку
            </a>
          )}
        </div>
      </div>
    );
  }
}
