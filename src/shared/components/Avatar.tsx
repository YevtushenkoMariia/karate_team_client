import clsx from "clsx";
import { User } from "lucide-react";

import { NEUTRAL_AVATAR_COLOR } from "../constants/colors";
import { userFormatter } from "../utils/profile";

type AvatarSize = "sm" | "md" | "lg" | "xl";

type AvatarProps = {
  name?: string | null;
  surname?: string | null;
  /** Колір беремо з цього рядка, якщо потрібен інший, ніж від літер. */
  colorSeed?: string;
  /** Позначка не-людини (група, клуб): один спокійний колір для всіх. */
  neutral?: boolean;
  size?: AvatarSize;
  className?: string;
};

/**
 * Розмір ініціалів прив'язаний до діаметра кола, тому тут самі лише
 * розміри: шрифт і товщину задає сам компонент, колір — пара токенів.
 */
const SIZE_CLASSNAMES: Record<AvatarSize, string> = {
  sm: "h-9 w-9 text-sm",
  md: "h-16 w-16 text-xl",
  lg: "h-20 w-20 text-[28px]",
  xl: "h-28 w-28 text-4xl",
};

/** Кругла аватарка з ініціалами та кольором, похідним від імені. */
export default function Avatar({
  name,
  surname,
  colorSeed,
  neutral = false,
  size = "md",
  className,
}: AvatarProps) {
  const letters = userFormatter.GetAvatarLetter(name, surname);
  const { background, color } = neutral
    ? NEUTRAL_AVATAR_COLOR
    : userFormatter.getAvatarColor(colorSeed ?? letters);

  return (
    <div
      className={clsx(
        "flex shrink-0 items-center justify-center rounded-full",
        "font-heading font-bold",
        SIZE_CLASSNAMES[size],
        className,
      )}
      style={{ backgroundColor: background, color }}
    >
      {letters || (
        <User aria-hidden="true" className="h-1/2 w-1/2" strokeWidth={1.5} />
      )}
    </div>
  );
}
