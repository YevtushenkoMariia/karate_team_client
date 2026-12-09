import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type EmptyStateProps = {
  /** Іконка розділу — лише з `lucide-react`. */
  icon: LucideIcon;
  /** Чого ще немає. Коротко, без вибачень. */
  message: string;
  /** Що зробити далі. Текст, який веде до дії нижче. */
  hint?: string;
  /** Компактний варіант для блоку всередині сторінки. */
  compact?: boolean;
  /** Сама дія: кнопка або посилання. */
  children?: ReactNode;
};

/**
 * Єдиний порожній стан. Будова та сама, що в `ErrorState`, тому обидва
 * читаються як одна родина, але сигнал тут спокійний: світло-зелена
 * іконка замість червоної, бо порожньо — це не помилка. Підказка й
 * кнопка показують наступну дію, а не лишають користувача на місці.
 */
export default function EmptyState({
  icon: Icon,
  message,
  hint,
  compact = false,
  children,
}: EmptyStateProps) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center gap-3 text-center",
        compact ? "py-6" : "p-8",
      )}
    >
      <Icon
        aria-hidden="true"
        className={clsx(
          "text-(--light-green)",
          compact ? "h-6 w-6" : "h-10 w-10",
        )}
        strokeWidth={1.5}
      />

      <p className={compact ? "text-small text-(--black)" : "text-body"}>
        {message}
      </p>

      {hint && <p className="text-small text-(--dark-grey)">{hint}</p>}

      {children && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
