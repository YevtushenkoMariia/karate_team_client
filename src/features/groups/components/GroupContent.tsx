import { UserPlus } from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/features/auth";
import Button from "@/shared/components/Button";
import { MESSAGES } from "@/shared/constants/messages";
import { getErrorMessage } from "@/shared/utils/errorMessage";

import { useGroups } from "../hooks/useGroups";

import JoinGroupModal from "./JoinGroupModal";
import GroupRow from "./GroupRow";
import GroupsSkeleton from "./GroupsSkeleton";

export default function GroupContent() {
  const { user } = useAuth();
  const { groups, isLoading, error, refetch } = useGroups();
  const [isJoinOpen, setIsJoinOpen] = useState(false);

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button
          icon={<UserPlus size={18} />}
          onClick={() => setIsJoinOpen(true)}
        >
          Приєднатися
        </Button>
      </div>

      {isLoading ? (
        <GroupsSkeleton />
      ) : error ? (
        <div className="flex flex-col items-center gap-3 p-8 text-center">
          <p className="text-body text-(--red)">
            {getErrorMessage(error, MESSAGES.errors.groupsLoad)}
          </p>
          <button
            type="button"
            className="text-button text-(--green) underline"
            onClick={() => void refetch()}
          >
            {MESSAGES.retry}
          </button>
        </div>
      ) : groups.length > 0 ? (
        <div className="mx-auto grid w-full grid-cols-1 gap-4 pb-28 md:grid-cols-2">
          {groups.map((group) => (
            <GroupRow key={group.id} groupData={group} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-8">
          <p className="text-body text-(--dark-grey)">
            {user?.role === "SPORTSMAN"
              ? MESSAGES.empty.groups
              : MESSAGES.empty.groupsWithCreate}
          </p>
        </div>
      )}

      <JoinGroupModal open={isJoinOpen} onClose={() => setIsJoinOpen(false)} />
    </>
  );
}
