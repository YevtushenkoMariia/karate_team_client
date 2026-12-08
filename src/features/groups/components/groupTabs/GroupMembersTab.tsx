import clsx from "clsx";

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
          <div className="py-6 text-center">
            <p className="text-small text-(--red)">
              {getErrorMessage(membersQuery.error, MESSAGES.errors.membersLoad)}
            </p>
            <button
              type="button"
              className="mt-2 text-button text-(--green) underline"
              onClick={() => void membersQuery.refetch()}
            >
              {MESSAGES.retry}
            </button>
          </div>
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
