import type { ButtonHTMLAttributes, ReactNode } from "react";

import Spinner from "./Spinner";
import {
  getButtonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "./buttonStyles";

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
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={getButtonClassName({ variant, size, className })}
      {...rest}
    >
      {isLoading ? <Spinner /> : icon}
      {isLoading ? (loadingLabel ?? children) : children}
    </button>
  );
}
