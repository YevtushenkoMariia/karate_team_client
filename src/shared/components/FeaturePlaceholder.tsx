import { Hourglass } from "lucide-react";
import { Link } from "react-router-dom";

import { getButtonClassName } from "./buttonStyles";

type FeaturePlaceholderProps = {
  /** Назва розділу, щоб користувач бачив, чого саме ще немає. */
  feature?: string;
  /**
   * Компактний варіант для блоку всередині готової сторінки: там
   * користувачу вже є куди йти, тому посилання зайве.
   */
  compact?: boolean;
};

/**
 * Заглушка для розділів, які ще в роботі. Раніше ці п'ять екранів
 * (головна, плани, повідомлення, спортсмени, статистика) дублювали
 * однакову розмітку англійською. Повний варіант веде до груп — єдиного
 * розділу з даними, — щоб екран не лишався тупиком.
 */
export default function FeaturePlaceholder({
  feature,
  compact = false,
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

      {!compact && (
        <Link
          to="/groups"
          className={getButtonClassName({ variant: "outline" })}
        >
          Перейти до груп
        </Link>
      )}
    </div>
  );
}
