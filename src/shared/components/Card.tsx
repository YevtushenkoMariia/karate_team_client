import type { HTMLAttributes, ReactNode } from "react";

import { getCardClassName } from "./cardStyles";

type CardProps = {
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

/** Біла картка з рамкою й тінню — базовий контейнер списків і блоків. */
export default function Card({ children, className, ...rest }: CardProps) {
  return (
    <div className={getCardClassName(className)} {...rest}>
      {children}
    </div>
  );
}
