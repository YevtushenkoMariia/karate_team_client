import clsx from "clsx";

import ErrorState from "@/shared/components/ErrorState";
import { MESSAGES } from "@/shared/constants/messages";
import { getErrorMessage } from "@/shared/utils/errorMessage";

import { useGroupMembers } from "../../hooks/useGroups";
import GroupMemberRow from "../GroupMemberRow";
import GroupMembersSkeleton from "../GroupMembersSkeleton";

type GroupMembersTabProps = {
  groupId: string;
};

export default function GroupMembersTab({ groupId }: GroupMembersTabProps) {
  const membersQuery = useGroupMembers(groupId);
  const members = membersQuery.data ?? [];

  return (
    <div className={clsx("")}>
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
          <div className="flex items-center justify-center py-6">
            <span className="text-small text-(--dark-grey)">
              {MESSAGES.empty.members}
            </span>
          </div>
        ) : (
          members.map((member) => (
            <GroupMemberRow key={member.id} member={member} />
          ))
        )}
      </div>
    </div>
  );
}
