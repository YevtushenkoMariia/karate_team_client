
import clsx from "clsx";
import { useGroupMembers } from "../../hooks/useGroups";
import GroupMemberRow from "../GroupMemberRow";
import { getErrorMessage } from "@/shared/utils/errorMessage";

type GroupMembersTabProps = {
  groupId: string;
};

export default function GroupMembersTab({ groupId }: GroupMembersTabProps) {
  const membersQuery = useGroupMembers(groupId);
  const members = membersQuery.data ?? [];

  return (
    <div
      className={clsx(
        "",
      )}
    >
      <div className="flex flex-col gap-4">
        {membersQuery.isLoading ? (
          <p className="py-6 text-center text-small text-(--dark-grey)">
            Завантаження учасників...
          </p>
        ) : membersQuery.isError ? (
          <div className="py-6 text-center">
            <p className="text-small text-(--red)">
              {getErrorMessage(
                membersQuery.error,
                "Не вдалося завантажити учасників групи",
              )}
            </p>
            <button
              type="button"
              className="mt-2 text-button text-(--green) underline"
              onClick={() => void membersQuery.refetch()}
            >
              Спробувати ще раз
            </button>
          </div>
        ) : members.length === 0 ? (
          <div className="flex items-center justify-center py-6">
            <span className="text-small text-(--dark-grey)">
              У групі поки немає учасників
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
