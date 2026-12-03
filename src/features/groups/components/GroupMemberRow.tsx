import clsx from "clsx";
import { UserRound } from "lucide-react";

import { userFormatter } from "@/shared/utils/profile";

import { type GroupMember } from "../types/groups.types";

type GroupMemberRowProps = {
  member: GroupMember;
};

export default function GroupMemberRow({ member }: GroupMemberRowProps) {
  const displayName = userFormatter.GetDisplayName(member.name, member.surname);

const avatarLetter   = userFormatter.GetAvatarLetter(member.name, member.surname);
  return (
    <div
      className={clsx(
        "flex items-center gap-4 border-2 border-(--grey)",
        "rounded-[20px] p-4 bg-(-white) shadow-xs w-full",
      )}
    >
      <div
        className={clsx(
          "flex h-16 w-16 shrink-0 items-center justify-center",
          "rounded-full font-heading text-section-title",
          "text-(--white)",
        )}
        style={{
          backgroundColor: userFormatter.getAvatarColor(displayName),
        }}
      >
        {avatarLetter}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-small-bold text-(--black)">
          {displayName}
        </span>

        <div className="flex items-center gap-1.5 text-(--dark-grey)">
          <UserRound size={14} className="shrink-0" />

          <span className="text-small">
            {userFormatter.GetRoleLabel(member.role)}
          </span>
        </div>
      </div>
    </div>
  );
}
