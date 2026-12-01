
import {
    type Profile,
    type ProfileRequest,
    type ProfileUpdateRequest,
} from "../types/profile.types";

export interface IAuthApi {

    getProfile(userData: ProfileRequest, signal?: AbortSignal): Promise<Profile>;

    updateProfile(userData: ProfileUpdateRequest): Promise<Profile>;
}
