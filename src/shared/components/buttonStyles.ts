import clsx from "clsx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
export type ButtonSize = "md" | "sm";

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

type ButtonClassNameOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/**
 * Класи кнопки. Окремо від `Button`, щоб посилання (`<a>`, `<Link>`)
 * виглядали як кнопка без вкладеного `<button>`.
 */
export function getButtonClassName({
  variant = "primary",
  size = "md",
  className,
}: ButtonClassNameOptions = {}) {
  return clsx(
    "inline-flex items-center justify-center gap-2 rounded-full text-button",
    "transition disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT_CLASSNAMES[variant],
    SIZE_CLASSNAMES[size],
    className,
  );
}
