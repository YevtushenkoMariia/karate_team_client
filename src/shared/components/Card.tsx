import clsx from "clsx";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

/** Біла картка з рамкою й тінню — базовий контейнер списків і блоків. */
export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-[20px] border-2 border-(--grey) bg-(--white) shadow-xs",
        className,
      )}
    >
      {children}
    </div>
  );
}
