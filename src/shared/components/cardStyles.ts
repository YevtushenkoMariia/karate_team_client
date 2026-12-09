import clsx from "clsx";

/**
 * Класи базової картки. Окремо від `Card`, щоб посилання й списки
 * (`<a>`, `<dl>`) були карткою самі, без зайвої обгортки.
 */
export function getCardClassName(className?: string) {
  return clsx(
    "rounded-[20px] border-2 border-(--grey) bg-(--white) shadow-xs",
    className,
  );
}
