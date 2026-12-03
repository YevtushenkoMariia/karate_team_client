import { Component, type ErrorInfo, type ReactNode } from "react";

import { logger } from "../utils/logger";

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
    if (
      this.state.error &&
      previousProps.resetKey !== this.props.resetKey
    ) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error("Unhandled render error", error, errorInfo.componentStack);
  }

  private handleRetry = () => {
    this.setState({ error: null });
  };

  render() {
    if (!this.state.error) {
      return this.props.children;
    }

    return (
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <h2 className="text-section-title text-(--black)">
          Щось пішло не так
        </h2>
        <p className="text-body text-(--dark-grey)">
          Сторінку не вдалося показати. Спробуйте ще раз або оновіть застосунок.
        </p>
        <button
          type="button"
          onClick={this.handleRetry}
          className="rounded-full bg-(--red) px-5 py-2.5 text-button text-white transition hover:bg-(--middle-red)"
        >
          Спробувати ще раз
        </button>
      </div>
    );
  }
}
