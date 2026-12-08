import type { Id } from "@/shared/domain";

export const API_PREFIX = "/api/v1";

/**
 * Шляхи API. Ідентифікатор користувача в них не передається:
 * свої дані сервер віддає на /me, а кого обслуговувати — визначає
 * за токеном. Чужий профіль має окремий ендпоінт із перевіркою прав.
 */
export const ENDPOINTS = {
  auth: {
    login: `${API_PREFIX}/auth/login`,
    register: `${API_PREFIX}/auth/register`,
    refresh: `${API_PREFIX}/auth/refresh`,
    logout: `${API_PREFIX}/auth/logout`,
  },
  profile: {
    me: `${API_PREFIX}/me/profile`,
    member: (userId: Id) => `${API_PREFIX}/members/${userId}/profile`,
  },
  location: {
    cities: `${API_PREFIX}/location/cities`,
    clubs: `${API_PREFIX}/location/clubs`,
  },
  groups: {
    list: `${API_PREFIX}/groups`,
    create: `${API_PREFIX}/groups`,
    join: `${API_PREFIX}/groups/join`,
    detail: (groupId: Id) => `${API_PREFIX}/groups/${groupId}`,
    members: (groupId: Id) => `${API_PREFIX}/groups/${groupId}/members`,
  },
} as const;
