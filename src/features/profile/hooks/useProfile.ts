import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuth } from "@/features/auth";
import type { Role } from "@/shared/types/roles";
import { userService } from "../services/profile.service";
import type { ProfileUpdateRequest } from "../types/profile.types";

export const profileKeys = {
  all: ["profile"] as const,
  detail: (userId: string | undefined, role: Role | undefined) =>
    [...profileKeys.all, userId, role] as const,
};

export function useProfile() {
  const { user } = useAuth();
  const userId = user?.id;
  const role = user?.role;

  const query = useQuery({
    queryKey: profileKeys.detail(userId, role),
    queryFn: ({ signal }) => {
      if (!userId || !role) {
        throw new Error("Не вдалося визначити користувача");
      }

      return userService.getProfileData(userId, role, signal);
    },
    enabled: Boolean(userId && role),
  });

  return { ...query, userId, role };
}

export function useUpdateProfile() {
  return useMutation({
    mutationFn: (payload: ProfileUpdateRequest) =>
      userService.updateProfile(payload),
  });
}
