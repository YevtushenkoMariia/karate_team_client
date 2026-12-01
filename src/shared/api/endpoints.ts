export const ENDPOINTS = {
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
  },
  user: {
    profile: "/api/user/profile",
    profileUpdate: "/api/user/profile-update",
  },
  location: {
    cities: "/api/location/cities",
    clubs: "/api/location/clubs",
  },
  groups: {
    list: (userId: string) => `/api/${userId}/groups`,
    detail: (userId: string, groupId: string | number) =>
      `/api/${userId}/groups/${groupId}`,
    join: (userId: string) => `/api/${userId}/groups/join`,
    members: (userId: string, groupId: string | number) =>
      `/api/${userId}/groups/${groupId}/members`,
  },
} as const;
