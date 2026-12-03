import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "@/features/auth";

import { groupService } from "../services/groups.services";
import type {
  GroupMembersRequest,
  GroupRequest,
  GroupsRequest,
  JoinGroupRequest,
} from "../types/groups.types";

export const groupKeys = {
  all: ["groups"] as const,
  lists: () => [...groupKeys.all, "list"] as const,
  list: (userId: string | undefined, role: GroupsRequest["role"] | undefined) =>
    [...groupKeys.lists(), userId, role] as const,
  details: () => [...groupKeys.all, "detail"] as const,
  detail: (
    userId: string | undefined,
    groupId: GroupRequest["groupId"] | undefined,
    role: GroupRequest["role"] | undefined,
  ) => [...groupKeys.details(), userId, groupId, role] as const,
  members: () => [...groupKeys.all, "members"] as const,
  groupMembers: (
    userId: string | undefined,
    groupId: GroupMembersRequest["groupId"] | undefined,
  ) => [...groupKeys.members(), userId, groupId] as const,
};

export function useGroups() {
  const { user } = useAuth();
  const userId = user?.id;
  const role = user?.role;

  const query = useQuery({
    queryKey: groupKeys.list(userId, role),
    queryFn: ({ signal }) => {
      if (!userId || !role) {
        throw new Error("Не вдалося визначити користувача");
      }

      return groupService.getGroups({ userId, role }, signal);
    },
    enabled: Boolean(userId && role),
  });

  return {
    groups: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}

export function useGroup(groupId: string | undefined) {
  const { user } = useAuth();
  const userId = user?.id;
  const role = user?.role;

  return useQuery({
    queryKey: groupKeys.detail(userId, groupId, role),
    queryFn: ({ signal }) => {
      if (!userId || !groupId) {
        throw new Error("Не вдалося визначити групу");
      }

      return groupService.getGroup({ userId, groupId, role }, signal);
    },
    enabled: Boolean(userId && groupId),
  });
}

export function useGroupMembers(groupId: string | undefined) {
  const { user } = useAuth();
  const userId = user?.id;

  return useQuery({
    queryKey: groupKeys.groupMembers(userId, groupId),
    queryFn: ({ signal }) => {
      if (!userId || !groupId) {
        throw new Error("Не вдалося визначити учасників групи");
      }

      return groupService.getGroupMembers({ userId, groupId }, signal);
    },
    enabled: Boolean(userId && groupId),
  });
}

export function useJoinGroup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: JoinGroupRequest) => groupService.joinGroup(request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: groupKeys.all }),
  });
}
