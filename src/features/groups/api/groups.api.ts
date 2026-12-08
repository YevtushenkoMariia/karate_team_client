import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type { Id } from "@/shared/domain";

import type {
  GroupData,
  GroupMember,
  JoinGroupRequest,
} from "../types/groups.types";

import type { IGroupApi } from "./groups.api.interface";

export class GroupsApi implements IGroupApi {
  public async getGroups(signal?: AbortSignal): Promise<GroupData[]> {
    const response = await api.get(ENDPOINTS.groups.list, { signal });

    return response.data;
  }

  public async getGroup(groupId: Id, signal?: AbortSignal): Promise<GroupData> {
    const response = await api.get(ENDPOINTS.groups.detail(groupId), {
      signal,
    });

    return response.data;
  }

  public async joinGroup(request: JoinGroupRequest): Promise<GroupData | null> {
    const response = await api.post(ENDPOINTS.groups.join, request);

    return response.data;
  }

  public async getGroupMembers(
    groupId: Id,
    signal?: AbortSignal,
  ): Promise<GroupMember[]> {
    const response = await api.get(ENDPOINTS.groups.members(groupId), {
      signal,
    });

    return response.data;
  }
}

export const groupApiInstance = new GroupsApi();
