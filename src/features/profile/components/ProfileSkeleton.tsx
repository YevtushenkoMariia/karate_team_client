import clsx from "clsx";

import Skeleton, { SkeletonScreen } from "@/shared/components/Skeleton";

const LIST_COUNT = 2;
const ROWS_PER_LIST = 4;

/** Каркас сторінки профілю: картка користувача та списки полів. */
export default function ProfileSkeleton() {
  return (
    <SkeletonScreen
      label="Завантаження профілю"
      className={clsx(
        "grid grid-cols-1 gap-3 px-4 py-4",
        "md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-6",
      )}
    >
      <div
        className={clsx(
          "flex flex-col items-center gap-4 rounded-[20px] border-4",
          "border-(--light-green) bg-(--white) px-8 py-8 shadow-md",
          "col-span-1 md:col-span-2 lg:col-span-1",
        )}
      >
        <Skeleton className="h-28 w-28 rounded-full" />
        <Skeleton className="h-5 w-40 rounded-full" />
        <Skeleton className="h-4 w-24 rounded-full" />
        <Skeleton className="h-10 w-full rounded-full" />
      </div>

      {Array.from({ length: LIST_COUNT }, (_, listIndex) => (
        <div
          key={listIndex}
          className={clsx(
            "flex h-full flex-col gap-5 rounded-[20px]",
            "bg-(--white) px-8 py-6 shadow-md",
          )}
        >
          {Array.from({ length: ROWS_PER_LIST }, (_, rowIndex) => (
            <div key={rowIndex} className="flex flex-col gap-2">
              <Skeleton className="h-3 w-28 rounded-full" />
              <Skeleton className="h-4 w-44 rounded-full" />
            </div>
          ))}
        </div>
      ))}
    </SkeletonScreen>
  );
}
