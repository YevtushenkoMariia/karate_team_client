import { UserPlus, Users } from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/features/auth";
import Button from "@/shared/components/Button";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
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
        <ErrorState
          message={getErrorMessage(error, MESSAGES.errors.groupsLoad)}
          onRetry={() => void refetch()}
        />
      ) : groups.length > 0 ? (
        <div className="mx-auto grid w-full grid-cols-1 gap-4 pb-28 md:grid-cols-2">
          {groups.map((group) => (
            <GroupRow key={group.id} groupData={group} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Users}
          message={MESSAGES.empty.groups}
          hint={
            user?.role === "SPORTSMAN"
              ? MESSAGES.empty.groupsHintSportsman
              : MESSAGES.empty.groupsHintCoach
          }
        >
          <Button
            icon={<UserPlus size={18} />}
            onClick={() => setIsJoinOpen(true)}
          >
            {MESSAGES.empty.joinByCode}
          </Button>
        </EmptyState>
      )}

      <JoinGroupModal open={isJoinOpen} onClose={() => setIsJoinOpen(false)} />
    </>
  );
}
