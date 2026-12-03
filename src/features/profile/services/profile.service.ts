import type { Id } from "@/shared/types/id.types";
import type { Role } from "@/shared/types/roles";
import {
  MISSING_ROLE,
  MISSING_USER,
  MissingContextError,
} from "@/shared/utils/appErrors";

import type { IProfileApi } from "../api/api.interface";
import { profileApiInstance } from "../api/profile.api";
import type { Profile, ProfileDraft } from "../types/profile.types";
import { toProfileUpdateRequest } from "../utils/profile.mapper";

/**
 * Відповідальність сервісу: перевірити вхідні дані та перевести
 * чернетку форми у контракт API. Помилки не ковтає — підіймає вище,
 * щоб UI показав їх користувачу.
 */
export class ProfileService {
  private readonly profileApi: IProfileApi;

  constructor(profileApi: IProfileApi) {
    this.profileApi = profileApi;
  }

  public async getProfileData(
    userId: Id | undefined,
    role: Role | undefined,
    signal?: AbortSignal,
  ): Promise<Profile> {
    if (!userId) {
      throw new MissingContextError(MISSING_USER);
    }

    if (!role) {
      throw new MissingContextError(MISSING_ROLE);
    }

    return this.profileApi.getProfile({ userId, role }, signal);
  }

  /**
   * Збереження профілю: сервіс сам перетворює чернетку форми
   * у тіло запиту, тому компонент не знає про контракт API.
   */
  public async saveProfile(draft: ProfileDraft): Promise<Profile> {
    return this.profileApi.updateProfile(toProfileUpdateRequest(draft));
  }
}

export const profileService = new ProfileService(profileApiInstance);
