import type {
  GroupData,
  GroupMembersRequest,
  GroupRequest,
  GroupsRequest,
  JoinGroupRequest,
  GroupMember,
} from "../types/groups.types";
import api from "@/shared/api/axios.api";
import type { IGroupApi } from "./group.interface";
import { ENDPOINTS } from "@/shared/api/endpoints";

export class GroupsApi implements IGroupApi {
  public async getGroups(userData: GroupsRequest): Promise<GroupData[]> {
    const { userId, role } = userData;

    const response = await api.get(ENDPOINTS.groups.list(userId), {
      params: { role },
    });

    console.log("getGroups response:", response);
    return response.data;
  }

  public async getGroup(userData: GroupRequest): Promise<GroupData> {
    const { userId, groupId, role } = userData;
    const response = await api.get(
      ENDPOINTS.groups.detail(userId, groupId),
      {
      params: role ? { role } : undefined,
      },
    );

    console.log("getGroup response:", response);
    return response.data;
  }

  public async joinGroup(
    userData: JoinGroupRequest,
  ): Promise<GroupData | null> {
    const { userId, groupCode } = userData;
    const response = await api.post(ENDPOINTS.groups.join(userId), {
      groupCode,
    });
    console.log("joinGroup response:", response);
    return response.data;
  }

  public async getGroupMembers(
    userData: GroupMembersRequest,
  ): Promise<GroupMember[]> {
    const { userId, groupId } = userData;

    console.log(`Fetching members for userId: ${userId}, groupId: ${groupId}`);

    const response = await api.get(
      ENDPOINTS.groups.members(userId, groupId),
    );

    // const response: GroupMember[] = [
    //     {
    //         id: 1,
    //         name: "John",
    //         surname: "Doe",
    //         role: 'ADMIN',
    //     },
    //     {
    //         id: 2,
    //         name: "Jane",
    //         surname: "Smith",
    //         role: 'SPORTSMAN',
    //     },
    //     {
    //         id: 3,
    //         name: "Alice",
    //         surname: "Johnson",
    //         role: 'SPORTSMAN',
    //     }
    // ]

    console.log("getGroupMembers response:", response);
    return response.data;
  }
}

export const groupApiInstance = new GroupsApi();
