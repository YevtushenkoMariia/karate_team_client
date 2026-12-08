import type { Id } from "@/shared/domain";

import type {
  GroupData,
  GroupMember,
  JoinGroupRequest,
} from "../types/groups.types";

/**
 * Жоден метод не приймає id користувача: сервер визначає його
 * за токеном і віддає саме його групи.
 */
export interface IGroupApi {
  getGroups(signal?: AbortSignal): Promise<GroupData[]>;
  getGroup(groupId: Id, signal?: AbortSignal): Promise<GroupData | null>;
  joinGroup(request: JoinGroupRequest): Promise<GroupData | null>;
  getGroupMembers(groupId: Id, signal?: AbortSignal): Promise<GroupMember[]>;
}
