import clsx from "clsx";

import Skeleton, { SkeletonScreen } from "@/shared/components/Skeleton";

const ROW_COUNT = 3;

/** Каркас списку учасників групи. */
export default function GroupMembersSkeleton() {
  return (
    <SkeletonScreen
      label="Завантаження учасників"
      className="flex flex-col gap-4"
    >
      {Array.from({ length: ROW_COUNT }, (_, index) => (
        <div
          key={index}
          className={clsx(
            "flex w-full items-center gap-4 rounded-[20px]",
            "border-2 border-(--grey) p-4 shadow-xs",
          )}
        >
          <Skeleton className="h-16 w-16 shrink-0 rounded-full" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-40 rounded-full" />
            <Skeleton className="h-3 w-24 rounded-full" />
          </div>
        </div>
      ))}
    </SkeletonScreen>
  );
}
