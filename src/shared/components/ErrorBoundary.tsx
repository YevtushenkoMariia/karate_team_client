import { Component, type ErrorInfo, type ReactNode } from "react";

import { MESSAGES } from "../constants/messages";
import { SUPPORT_EMAIL } from "../constants/support";
import { logger } from "../utils/logger";
import {
  buildSupportMailto,
  buildSupportMessage,
  collectDiagnostics,
} from "../utils/support";

import ErrorState from "./ErrorState";
import { getButtonClassName } from "./buttonStyles";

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
      <ErrorState
        title="Щось пішло не так"
        message={MESSAGES.errors.render}
        onRetry={this.handleRetry}
      >
        {this.supportMailto && (
          <a
            href={this.supportMailto}
            className={getButtonClassName({ variant: "outline" })}
          >
            Написати в підтримку
          </a>
        )}
      </ErrorState>
    );
  }
}
