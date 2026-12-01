import type { Role } from "@/shared/types/roles";
import type { IAuthApi } from "../api/api.interface";
import { authApiInstance } from "../api/profile.api";
import type {
  ProfileRequest,
  ProfileUpdateRequest
} from "../types/profile.types";
import type { ProfileResponse } from "../types/response.type";

export class UserService {
  private auth: IAuthApi;

  constructor(authApi: IAuthApi) {
    this.auth = authApi;
  }

  public async getProfileData(
    userId?: string,
    role?: Role,
    signal?: AbortSignal,
  ): Promise<ProfileResponse | null> {
    if (!userId || !role) {
      console.error("User ID or role is missing. Cannot fetch profile data");
      return null;
    }

    const requestData: ProfileRequest = {
      userId,
      role,
    };

    const response = await this.auth.getProfile(requestData, signal);

    return response;
  }

  public async updateProfile(
    payload: ProfileUpdateRequest,
  ): Promise<ProfileResponse> {
    const response = await this.auth.updateProfile(payload);

    return response;
  }
}

export const userService = new UserService(authApiInstance);
