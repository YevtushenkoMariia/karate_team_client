import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";
import {
  type ProfileRequest,
  type ProfileUpdateRequest,
} from "../types/profile.types";
import type { ProfileResponse } from "../types/response.type";
import type { IAuthApi } from "./api.interface";

export class AuthApi implements IAuthApi {
  public async getProfile(
    userData: ProfileRequest,
    signal?: AbortSignal,
  ): Promise<ProfileResponse> {
    const response = await api.get(ENDPOINTS.user.profile, {
      params: userData,
      signal,
    });

    return response.data;
  }

  public async updateProfile(userData: ProfileUpdateRequest): Promise<ProfileResponse> {
    const response = await api.put(ENDPOINTS.user.profileUpdate, userData);
    return response.data;
  }
}

export const authApiInstance = new AuthApi();
