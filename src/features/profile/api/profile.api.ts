import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";
import { parseApiResponse } from "@/shared/api/apiContract";

import {
  type Profile,
  type ProfileRequest,
  type ProfileUpdateRequest,
} from "../types/profile.types";

import { profileSchema } from "./profile.schemas";
import type { IProfileApi } from "./api.interface";

export class ProfileApi implements IProfileApi {
  public async getProfile(
    userData: ProfileRequest,
    signal?: AbortSignal,
  ): Promise<Profile> {
    const response = await api.get(ENDPOINTS.user.profile, {
      params: userData,
      signal,
    });

    return parseApiResponse(profileSchema, response.data, "профіль");
  }

  public async updateProfile(
    userData: ProfileUpdateRequest,
  ): Promise<Profile> {
    const response = await api.put(ENDPOINTS.user.profileUpdate, userData);

    return parseApiResponse(profileSchema, response.data, "профіль");
  }
}

export const profileApiInstance = new ProfileApi();
