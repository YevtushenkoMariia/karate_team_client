import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";

import type {
  GroupData,
  GroupMembersRequest,
  GroupRequest,
  GroupsRequest,
  JoinGroupRequest,
  GroupMember,
} from "../types/groups.types";

import type { IGroupApi } from "./group.interface";

export class GroupsApi implements IGroupApi {
  public async getGroups(
    userData: GroupsRequest,
    signal?: AbortSignal,
  ): Promise<GroupData[]> {
    const { userId, role } = userData;

    const response = await api.get(ENDPOINTS.groups.list(userId), {
      params: { role },
      signal,
    });

    return response.data;
  }

  public async getGroup(
    userData: GroupRequest,
    signal?: AbortSignal,
  ): Promise<GroupData> {
    const { userId, groupId, role } = userData;
    const response = await api.get(
      ENDPOINTS.groups.detail(userId, groupId),
      {
        params: role ? { role } : undefined,
        signal,
      },
    );

    return response.data;
  }

  public async joinGroup(
    userData: JoinGroupRequest,
  ): Promise<GroupData | null> {
    const { userId, groupCode } = userData;
    const response = await api.post(ENDPOINTS.groups.join(userId), {
      groupCode,
    });
    return response.data;
  }

  public async getGroupMembers(
    userData: GroupMembersRequest,
    signal?: AbortSignal,
  ): Promise<GroupMember[]> {
    const { userId, groupId } = userData;

    const response = await api.get(
      ENDPOINTS.groups.members(userId, groupId),
      { signal },
    );

    return response.data;
  }
}

export const groupApiInstance = new GroupsApi();
