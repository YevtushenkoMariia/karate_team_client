import { type Role } from "@/shared/types/roles";
import type { Id } from "@/shared/types/id.types";

export type GroupsRequest = {
  userId: Id;
  role: Role;
};

export type GroupRequest = {
  userId: Id;
  groupId: Id;
  role?: Role;
};

export type GroupAuthor = {
  id?: Id;
  name: string;
  surname: string;
};

export type GroupData = {
  id: Id;
  name: string;
  code: string;
  membersCount: number;
  author: GroupAuthor;
};

export type JoinGroupRequest = {
  userId: Id;
  groupCode: string;
};

export type GroupMembersRequest = {
  userId: Id;
  groupId: Id;
};

export type GroupMember = {
  id: Id;
  name: string;
  surname: string;
  role: Role;
};
