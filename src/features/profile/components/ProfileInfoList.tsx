import { getCardClassName } from "@/shared/components/cardStyles";

import type { ProfileInfoItem } from "../utils/profileInfoItems";

type ProfileInfoListProps = {
  items: ProfileInfoItem[];
};

export default function ProfileInfoList({ items }: ProfileInfoListProps) {
  return (
    <dl
      className={getCardClassName(
        "flex h-full flex-col divide-y divide-(--grey) px-8 py-6",
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="py-2 first:pt-0">
          <dt className="text-label">{item.label}</dt>
          <dd className="mt-1 text-small-bold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
