import Skeleton, { SkeletonScreen } from "./Skeleton";

/** Заповнювач, поки довантажується код сторінки (React.lazy). */
export default function PageLoader() {
  return (
    <SkeletonScreen
      label="Завантаження сторінки"
      className="flex flex-col gap-4"
    >
      <Skeleton className="h-8 w-48 rounded-full" />
      <Skeleton className="h-40 w-full rounded-[20px]" />
    </SkeletonScreen>
  );
}
