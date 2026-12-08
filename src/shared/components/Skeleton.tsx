import clsx from "clsx";

type SkeletonProps = {
  className?: string;
};

/** Сірий блок-заповнювач на час завантаження. */
export default function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={clsx("animate-pulse bg-(--light-grey)", className)}
    />
  );
}

type SkeletonScreenProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * Обгортка для набору заповнювачів: екранний читач чує, що саме
 * завантажується, а зрячий користувач бачить каркас майбутнього вмісту.
 */
export function SkeletonScreen({
  label,
  children,
  className,
}: SkeletonScreenProps) {
  return (
    <div role="status" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
