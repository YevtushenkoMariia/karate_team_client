import clsx from "clsx";
import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

import { MESSAGES } from "../constants/messages";

import Button from "./Button";

type ErrorStateProps = {
  /** Що сталося: текст пояснює причину, а не вибачається. */
  message: string;
  /** Заголовок — лише для помилки на весь екран. */
  title?: string;
  /** Повторити запит. Без нього кнопки немає. */
  onRetry?: () => void;
  /** Компактний варіант для блоку всередині сторінки. */
  compact?: boolean;
  /** Додаткові дії поряд із «Спробувати ще раз». */
  children?: ReactNode;
};

/**
 * Єдиний стан помилки для всіх сторінок. Сигнал несе червона іконка —
 * як у тості, — тому сам текст лишається звичайного кольору й читається
 * легше, ніж повністю червоний абзац. Повтор запиту — звичайна кнопка
 * дії, а не підкреслене посилання.
 */
export default function ErrorState({
  message,
  title,
  onRetry,
  compact = false,
  children,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={clsx(
        "flex flex-col items-center gap-3 text-center",
        compact ? "py-6" : "p-8",
      )}
    >
      <AlertCircle
        aria-hidden="true"
        className={clsx("text-(--red)", compact ? "h-6 w-6" : "h-8 w-8")}
        strokeWidth={1.5}
      />

      {title && <h2 className="text-section-title">{title}</h2>}

      <p className={compact ? "text-small text-(--black)" : "text-body"}>
        {message}
      </p>

      {(onRetry || children) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <Button size={compact ? "sm" : "md"} onClick={onRetry}>
              {MESSAGES.retry}
            </Button>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
