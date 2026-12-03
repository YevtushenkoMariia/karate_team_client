import clsx from "clsx";

import Skeleton, { SkeletonScreen } from "@/shared/components/Skeleton";

const CARD_COUNT = 4;

/** Каркас списку груп: ті самі картки, що й у GroupRow. */
export default function GroupsSkeleton() {
  return (
    <SkeletonScreen
      label="Завантаження груп"
      className="mx-auto grid w-full grid-cols-1 gap-4 pb-28 md:grid-cols-2"
    >
      {Array.from({ length: CARD_COUNT }, (_, index) => (
        <div
          key={index}
          className={clsx(
            "w-full rounded-[20px] border-2 border-(--grey)",
            "bg-(--white) p-4 shadow-xs",
          )}
        >
          <div className="flex items-center gap-4">
            <Skeleton className="h-20 w-20 shrink-0 rounded-full" />
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <Skeleton className="h-4 w-2/3 rounded-full" />
              <Skeleton className="h-4 w-1/3 rounded-full" />
              <Skeleton className="h-4 w-1/4 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </SkeletonScreen>
  );
}
