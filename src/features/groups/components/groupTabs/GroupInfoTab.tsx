import { useState } from "react";
import { Check, Copy, UserRound, Users } from "lucide-react";

import { formatMembersCount } from "@/shared/utils/dataFormatter";
import Avatar from "@/shared/components/Avatar";
import Card from "@/shared/components/Card";
import { userFormatter } from "@/shared/utils/profile";

import type { GroupData } from "../../types/groups.types";

type GroupInfoTabProps = {
  group: GroupData;
};

export default function GroupInfoTab({ group }: GroupInfoTabProps) {
  const authorName = userFormatter.GetDisplayName(
    group?.author?.name,
    group?.author?.surname,
  );

  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    if (!group?.code) return;

    try {
      await navigator.clipboard.writeText(group.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Card className="flex min-w-0 flex-col gap-4 p-4 md:flex-row md:items-center md:gap-8">
      <div className="flex min-w-0 items-center gap-4 md:gap-8">
        <Avatar
          name={group.name}
          surname={group.author?.surname}
          colorSeed={group.name}
          size="lg"
          className="shrink-0"
        />

        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-center gap-2 text-(--dark-grey)">
            <UserRound size={16} className="shrink-0" />
            <span className="truncate text-small">Тренер: {authorName}</span>
          </div>

          <div className="flex items-center gap-2 text-(--dark-grey)">
            <Users size={16} className="shrink-0" />
            <span className="text-small">
              {formatMembersCount(group.membersCount ?? 0)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col md:ml-8 lg:ml-10">
        <span className="truncate text-small text-(--dark-grey)">
          Код групи
        </span>
        <div className="inline-flex items-center gap-2">
          <span className="text-small-bold tracking-wide text-(--black)">
            {group.code || "—"}
          </span>
          <button
            type="button"
            aria-label="Копіювати код"
            onClick={() => {
              void handleCopyCode();
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full
              text-(--dark-grey) transition-colors
              hover:bg-(--grey) hover:text-(--medium-black)"
          >
            {copied ? (
              <Check className="h-4 w-4 text-(--green)" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
          <span
            role="status"
            aria-live="polite"
            className="text-small text-(--green)"
          >
            {copied ? "Скопійовано" : ""}
          </span>
        </div>
      </div>
    </Card>
  );
}
