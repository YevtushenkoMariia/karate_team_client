import { UserPlus } from "lucide-react";

import Button from "@/shared/components/Button";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import { MESSAGES } from "@/shared/constants/messages";
import { getErrorMessage } from "@/shared/utils/errorMessage";

import { useGroupMembers } from "../../hooks/useGroups";
import GroupMemberRow from "../GroupMemberRow";
import GroupMembersSkeleton from "../GroupMembersSkeleton";

type GroupMembersTabProps = {
  groupId: string;
  /** Показати код групи: веде на вкладку «Інформація», де він лежить. */
  onShowCode: () => void;
};

export default function GroupMembersTab({
  groupId,
  onShowCode,
}: GroupMembersTabProps) {
  const membersQuery = useGroupMembers(groupId);
  const members = membersQuery.data ?? [];

  return (
    <div className="flex flex-col gap-4">
      {membersQuery.isLoading ? (
        <GroupMembersSkeleton />
      ) : membersQuery.isError ? (
        <ErrorState
          compact
          message={getErrorMessage(
            membersQuery.error,
            MESSAGES.errors.membersLoad,
          )}
          onRetry={() => void membersQuery.refetch()}
        />
      ) : members.length === 0 ? (
        <EmptyState
          compact
          icon={UserPlus}
          message={MESSAGES.empty.members}
          hint={MESSAGES.empty.membersHint}
        >
          <Button size="sm" variant="outline" onClick={onShowCode}>
            {MESSAGES.empty.showCode}
          </Button>
        </EmptyState>
      ) : (
        members.map((member) => (
          <GroupMemberRow key={member.id} member={member} />
        ))
      )}
    </div>
  );
}
