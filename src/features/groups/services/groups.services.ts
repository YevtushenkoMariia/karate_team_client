import type { Id } from "@/shared/types/id.types";
import type { Role } from "@/shared/types/roles";
import type {
  GroupData,
  GroupMember,
  GroupMembersRequest,
  GroupRequest,
  GroupsRequest,
  JoinGroupRequest,
} from "../types/groups.types";
import type { IGroupApi } from "../api/group.interface";
import { groupApiInstance } from "../api/groups";
import { MissingGroupContextError } from "../utils/groupsErrors";

function requireUserId(userId: Id | undefined): void {
  if (!userId) {
    throw new MissingGroupContextError("Не вдалося визначити користувача");
  }
}

function requireRole(role: Role | undefined): void {
  if (!role) {
    throw new MissingGroupContextError("Не вдалося визначити роль користувача");
  }
}

function requireGroupId(groupId: Id | undefined): void {
  if (!groupId) {
    throw new MissingGroupContextError("Не вдалося визначити групу");
  }
}

export class GroupsService {
  private readonly groupsApi: IGroupApi;

  constructor(groupsApi: IGroupApi) {
    this.groupsApi = groupsApi;
  }

  public async getGroups(
    userData: GroupsRequest,
    signal?: AbortSignal,
  ): Promise<GroupData[]> {
    requireUserId(userData.userId);
    requireRole(userData.role);

    // Порожній масив тут означає саме «груп немає»:
    // будь-яка помилка запиту підіймається вище.
    return this.groupsApi.getGroups(userData, signal);
  }

  public async getGroup(
    userData: GroupRequest,
    signal?: AbortSignal,
  ): Promise<GroupData | null> {
    requireUserId(userData.userId);
    requireGroupId(userData.groupId);

    return this.groupsApi.getGroup(userData, signal);
  }

  public async joinGroup(
    userData: JoinGroupRequest,
  ): Promise<GroupData | null> {
    requireUserId(userData.userId);

    return this.groupsApi.joinGroup({
      userId: userData.userId,
      groupCode: userData.groupCode.trim(),
    });
  }

  public async getGroupMembers(
    userData: GroupMembersRequest,
    signal?: AbortSignal,
  ): Promise<GroupMember[]> {
    requireUserId(userData.userId);
    requireGroupId(userData.groupId);

    return this.groupsApi.getGroupMembers(userData, signal);
  }
}

export const groupService = new GroupsService(groupApiInstance);
