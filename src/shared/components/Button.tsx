import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import Spinner from "./Spinner";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "md" | "sm";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  /** Дія триває: кнопка показує спінер і не приймає повторних кліків. */
  isLoading?: boolean;
  /** Підпис на час дії: «Збереження…» замість «Зберегти». */
  loadingLabel?: ReactNode;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const VARIANT_CLASSNAMES: Record<ButtonVariant, string> = {
  primary: "bg-(--red) text-(--white) hover:bg-(--middle-red)",
  secondary: "bg-(--green) text-(--white) hover:opacity-90",
  ghost: "text-(--dark-grey) hover:bg-(--hover-nav-bg) hover:text-(--black)",
  outline: "border-2 border-(--grey) text-(--green) hover:bg-(--avatar-bg)",
};

const SIZE_CLASSNAMES: Record<ButtonSize, string> = {
  md: "px-5 py-2.5",
  sm: "px-4 py-2",
};

/** Кнопка зі спільними стилями проєкту. */
export default function Button({
  variant = "primary",
  size = "md",
  icon,
  isLoading = false,
  loadingLabel,
  children,
  className,
  type = "button",
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled ?? isLoading}
      aria-busy={isLoading || undefined}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full text-button",
        "transition disabled:cursor-not-allowed disabled:opacity-60",
        VARIANT_CLASSNAMES[variant],
        SIZE_CLASSNAMES[size],
        className,
      )}
      {...rest}
    >
      {isLoading ? <Spinner /> : icon}
      {isLoading ? (loadingLabel ?? children) : children}
    </button>
  );
}
