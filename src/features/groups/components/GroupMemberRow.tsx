import { UserRound } from "lucide-react";

import Avatar from "@/shared/components/Avatar";
import Card from "@/shared/components/Card";
import { userFormatter } from "@/shared/utils/profile";

import { type GroupMember } from "../types/groups.types";

type GroupMemberRowProps = {
  member: GroupMember;
};

export default function GroupMemberRow({ member }: GroupMemberRowProps) {
  const displayName = userFormatter.GetDisplayName(member.name, member.surname);

  return (
    <Card className="flex w-full items-center gap-4 p-4">
      <Avatar
        name={member.name}
        surname={member.surname}
        colorSeed={displayName}
      />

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
    </Card>
  );
}
