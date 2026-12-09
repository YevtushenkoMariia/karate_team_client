import clsx from "clsx";

import { isDanLevel, karateLevelConvertor } from "../domain";
import type { KarateLevel } from "../domain";

type KarateLevelBadgeProps = {
  level: KarateLevel | null | undefined;
  className?: string;
};

/**
 * Ранг спортсмена поруч із іменем. Дан (майстерський ступінь) стоїть
 * чорним — так пояс позначають у кожній федерації; кю лишається
 * стриманим контуром. Кольорів поясів тут немає свідомо: відтінки
 * різняться від школи до школи, а чорний дан — ні.
 */
export default function KarateLevelBadge({
  level,
  className,
}: KarateLevelBadgeProps) {
  if (!level) {
    return null;
  }

  const isDan = isDanLevel(level);

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-label",
        isDan
          ? "bg-(--black) text-(--white)"
          : "border border-(--grey) text-(--medium-black)",
        className,
      )}
    >
      {karateLevelConvertor(level)}
    </span>
  );
}
