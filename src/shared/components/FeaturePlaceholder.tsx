import { Hourglass } from "lucide-react";

type FeaturePlaceholderProps = {
  /** Назва розділу, щоб користувач бачив, чого саме ще немає. */
  feature?: string;
};

/**
 * Заглушка для розділів, які ще в роботі. Раніше ці п'ять екранів
 * (головна, плани, повідомлення, спортсмени, статистика) дублювали
 * однакову розмітку англійською.
 */
export default function FeaturePlaceholder({
  feature,
}: FeaturePlaceholderProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
      <Hourglass
        aria-hidden="true"
        className="h-10 w-10 text-(--light-green)"
        strokeWidth={1.5}
      />
      <h2 className="text-body text-(--dark-grey)">У розробці</h2>
      <p className="text-small text-(--dark-grey)">
        {feature
          ? `Розділ «${feature}» з'явиться пізніше`
          : "Розділ з'явиться пізніше"}
      </p>
    </div>
  );
}
