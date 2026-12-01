export const API_PREFIX = "/api/v1";

export const ENDPOINTS = {
  auth: {
    login: `${API_PREFIX}/auth/login`,
    register: `${API_PREFIX}/auth/register`,
  },
  user: {
    profile: `${API_PREFIX}/user/profile`,
    profileUpdate: `${API_PREFIX}/user/profile-update`,
  },
  location: {
    cities: `${API_PREFIX}/location/cities`,
    clubs: `${API_PREFIX}/location/clubs`,
  },
  groups: {
    list: (userId: string) => `${API_PREFIX}/${userId}/groups`,
    detail: (userId: string, groupId: string | number) =>
      `${API_PREFIX}/${userId}/groups/${groupId}`,
    join: (userId: string) => `${API_PREFIX}/${userId}/groups/join`,
    members: (userId: string, groupId: string | number) =>
      `${API_PREFIX}/${userId}/groups/${groupId}/members`,
  },
} as const;
