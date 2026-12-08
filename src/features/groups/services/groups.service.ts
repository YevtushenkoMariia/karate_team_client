import type { Id } from "@/shared/domain";
import { MISSING_GROUP, MissingContextError } from "@/shared/utils/appErrors";

import type { IGroupApi } from "../api/groups.api.interface";
import { groupApiInstance } from "../api/groups.api";
import type {
  GroupData,
  GroupMember,
  JoinGroupRequest,
} from "../types/groups.types";

function requireGroupId(groupId: Id | undefined): void {
  if (!groupId) {
    throw new MissingContextError(MISSING_GROUP);
  }
}

export class GroupsService {
  private readonly groupsApi: IGroupApi;

  constructor(groupsApi: IGroupApi) {
    this.groupsApi = groupsApi;
  }

  public async getGroups(signal?: AbortSignal): Promise<GroupData[]> {
    // Порожній масив тут означає саме «груп немає»:
    // будь-яка помилка запиту підіймається вище.
    return this.groupsApi.getGroups(signal);
  }

  public async getGroup(
    groupId: Id | undefined,
    signal?: AbortSignal,
  ): Promise<GroupData | null> {
    requireGroupId(groupId);

    return this.groupsApi.getGroup(groupId as Id, signal);
  }

  public async joinGroup(request: JoinGroupRequest): Promise<GroupData | null> {
    return this.groupsApi.joinGroup({
      groupCode: request.groupCode.trim(),
    });
  }

  public async getGroupMembers(
    groupId: Id | undefined,
    signal?: AbortSignal,
  ): Promise<GroupMember[]> {
    requireGroupId(groupId);

    return this.groupsApi.getGroupMembers(groupId as Id, signal);
  }
}

export const groupService = new GroupsService(groupApiInstance);
