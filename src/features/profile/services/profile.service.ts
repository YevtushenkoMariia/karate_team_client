import type { Role } from "@/shared/types/roles";
import type { IProfileApi } from "../api/api.interface";
import { profileApiInstance } from "../api/profile.api";
import type {
  Profile,
  ProfileDraft,
  ProfileRequest,
} from "../types/profile.types";
import { toProfileUpdateRequest } from "../utils/profile.mapper";

export class ProfileService {
  private readonly profileApi: IProfileApi;

  constructor(profileApi: IProfileApi) {
    this.profileApi = profileApi;
  }

  public async getProfileData(
    userId?: string,
    role?: Role,
    signal?: AbortSignal,
  ): Promise<Profile | null> {
    if (!userId || !role) {
      console.error("User ID or role is missing. Cannot fetch profile data");
      return null;
    }

    const requestData: ProfileRequest = {
      userId,
      role,
    };

    const response = await this.profileApi.getProfile(requestData, signal);

    return response;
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
