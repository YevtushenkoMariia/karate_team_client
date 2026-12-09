import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "@/features/auth";
import type { Id } from "@/shared/domain";

import { groupService } from "../services/groups.service";
import type { GroupData, JoinGroupRequest } from "../types/groups.types";

/**
 * У ключах кешу лишається id користувача: сервер віддає групи
 * власника токена, тому після зміни користувача кеш не має
 * перевикористовуватися.
 */
export const groupKeys = {
  all: ["groups"] as const,
  lists: () => [...groupKeys.all, "list"] as const,
  list: (userId: Id | undefined) => [...groupKeys.lists(), userId] as const,
  details: () => [...groupKeys.all, "detail"] as const,
  detail: (userId: Id | undefined, groupId: Id | undefined) =>
    [...groupKeys.details(), userId, groupId] as const,
  members: () => [...groupKeys.all, "members"] as const,
  groupMembers: (userId: Id | undefined, groupId: Id | undefined) =>
    [...groupKeys.members(), userId, groupId] as const,
};

export function useGroups() {
  const { user } = useAuth();
  const userId = user?.id;

  const query = useQuery({
    queryKey: groupKeys.list(userId),
    queryFn: ({ signal }) => groupService.getGroups(signal),
    enabled: Boolean(userId),
  });

  return {
    groups: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}

export function useGroup(groupId: Id | undefined) {
  const { user } = useAuth();
  const userId = user?.id;
  const queryClient = useQueryClient();

  return useQuery<GroupData | null>({
    queryKey: groupKeys.detail(userId, groupId),
    queryFn: ({ signal }) => groupService.getGroup(groupId, signal),
    enabled: Boolean(userId && groupId),
    /**
     * Перехід зі списку груп показує назву одразу: вона вже є в кеші
     * списку. Запит усе одно йде — список не знає всіх полів групи, —
     * тому `isPlaceholderData` відрізняє назву з кешу від повних даних.
     */
    placeholderData: () =>
      queryClient
        .getQueryData<GroupData[]>(groupKeys.list(userId))
        ?.find((group) => group.id === groupId),
  });
}

export function useGroupMembers(groupId: Id | undefined) {
  const { user } = useAuth();
  const userId = user?.id;

  return useQuery({
    queryKey: groupKeys.groupMembers(userId, groupId),
    queryFn: ({ signal }) => groupService.getGroupMembers(groupId, signal),
    enabled: Boolean(userId && groupId),
  });
}

export function useJoinGroup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: JoinGroupRequest) => groupService.joinGroup(request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: groupKeys.all }),
  });
}
