import type {
  GroupData,
  GroupMember,
  GroupMembersRequest,
} from "../types/groups.types";
import type {
  GroupsRequest,
  GroupRequest,
  JoinGroupRequest,
} from "../types/groups.types";

export interface IGroupApi {
  getGroups(userData: GroupsRequest, signal?: AbortSignal): Promise<GroupData[]>;
  getGroup(userdata: GroupRequest, signal?: AbortSignal): Promise<GroupData | null>;
  joinGroup(userdata: JoinGroupRequest): Promise<GroupData | null>;
  getGroupMembers(
    userdata: GroupMembersRequest,
    signal?: AbortSignal,
  ): Promise<GroupMember[]>;
}
