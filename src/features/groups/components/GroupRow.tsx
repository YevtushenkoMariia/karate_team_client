import { UserRound, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Avatar from "@/shared/components/Avatar";
import Card from "@/shared/components/Card";
import { formatMembersCount } from "@/shared/utils/dataFormatter";
import { userFormatter } from "@/shared/utils/profile";

import type { GroupData } from "../types/groups.types";

interface GroupRowProps {
  groupData: GroupData;
}

export default function GroupRow({ groupData }: GroupRowProps) {
  const navigate = useNavigate();
  const authorName = userFormatter.GetDisplayName(
    groupData.author?.name,
    groupData.author?.surname,
  );

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/groups/${groupData.id}`)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigate(`/groups/${groupData.id}`);
        }
      }}
      className="w-full cursor-pointer p-4 transition-colors
        hover:border-(--red)"
    >
      <div className="flex items-center justify-between gap-4">
        {/* LEFT */}
        <div className="flex items-center gap-4 min-w-0 flex-1">
          {/* Avatar */}
          <Avatar
            name={groupData.name}
            surname={groupData.author?.surname}
            neutral
            size="lg"
          />

          {/* Main info */}
          <div className="min-w-0 text-left">
            <h3 className="truncate text-body-bold">{groupData.name}</h3>

            <div className="mt-2 flex flex-col gap-y-2 ">
              <div
                className="flex items-center gap-2 text-(--dark-grey)
            "
              >
                <UserRound size={16} />
                <span className="text-small overflow-hidden">{authorName}</span>
              </div>

              <div
                className="flex items-center gap-2 
              text-(--dark-grey)"
              >
                <Users size={16} />
                <span className="text-small">
                  {formatMembersCount(groupData.membersCount ?? 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
