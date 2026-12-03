import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth";
import type { Role } from "@/shared/types/roles";
import { profileService } from "../services/profile.service";
import type { ProfileDraft } from "../types/profile.types";
import { toStoredUser } from "../utils/profile.mapper";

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

      return profileService.getProfileData(userId, role, signal);
    },
    enabled: Boolean(userId && role),
  });

  return { ...query, userId, role };
}

/**
 * Збереження профілю: мутація сама оновлює користувача в AuthContext
 * і кеш запиту, тому компоненту лишається тільки показати результат.
 */
export function useSaveProfile() {
  const { user, updateUser } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (draft: ProfileDraft) => profileService.saveProfile(draft),
    onSuccess: (profile) => {
      updateUser(toStoredUser(profile));

      if (user?.id && user.role) {
        queryClient.setQueryData(
          profileKeys.detail(user.id, user.role),
          profile,
        );
      }
    },
  });
}
