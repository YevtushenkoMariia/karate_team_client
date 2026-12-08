import { parseApiResponse } from "@/shared/api/apiContract";
import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";

import {
  type Profile,
  type ProfileUpdateRequest,
} from "../types/profile.types";

import type { IProfileApi } from "./profile.api.interface";
import { profileSchema } from "./profile.schemas";

export class ProfileApi implements IProfileApi {
  public async getProfile(signal?: AbortSignal): Promise<Profile> {
    const response = await api.get(ENDPOINTS.profile.me, { signal });

    return parseApiResponse(profileSchema, response.data, "профіль");
  }

  public async updateProfile(userData: ProfileUpdateRequest): Promise<Profile> {
    // PATCH, бо тіло містить лише змінені поля.
    const response = await api.patch(ENDPOINTS.profile.me, userData);

    return parseApiResponse(profileSchema, response.data, "профіль");
  }
}

export const profileApiInstance = new ProfileApi();
