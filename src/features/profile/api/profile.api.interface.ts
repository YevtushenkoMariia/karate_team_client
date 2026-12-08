import {
  type Profile,
  type ProfileUpdateRequest,
} from "../types/profile.types";

export interface IProfileApi {
  /** Профіль поточного користувача: сервер визначає його за токеном. */
  getProfile(signal?: AbortSignal): Promise<Profile>;

  updateProfile(userData: ProfileUpdateRequest): Promise<Profile>;
}
