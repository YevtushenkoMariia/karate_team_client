import { type Id, type Role } from "@/shared/domain";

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

/** Приєднання до групи: користувача сервер бере з токена. */
export type JoinGroupRequest = {
  groupCode: string;
};

export type GroupMember = {
  id: Id;
  name: string;
  surname: string;
  role: Role;
};
