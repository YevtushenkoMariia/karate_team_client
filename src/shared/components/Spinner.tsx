import clsx from "clsx";

type SpinnerSize = "sm" | "md";

type SpinnerProps = {
  size?: SpinnerSize;
  className?: string;
  /** Підпис для екранного читача. Без нього спінер лишається декором. */
  label?: string;
};

const SIZE_CLASSNAMES: Record<SpinnerSize, string> = {
  sm: "h-4 w-4 border-2",
  md: "h-5 w-5 border-2",
};

/**
 * Коловий індикатор для кнопок і невеликих блоків.
 * Колір береться з `currentColor`, тому спінер підлаштовується під текст.
 */
export default function Spinner({
  size = "sm",
  className,
  label,
}: SpinnerProps) {
  return (
    <span
      role={label ? "status" : undefined}
      aria-hidden={label ? undefined : true}
      className={clsx("inline-flex items-center", className)}
    >
      <span
        className={clsx(
          "animate-spin rounded-full border-current border-t-transparent",
          SIZE_CLASSNAMES[size],
        )}
      />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
