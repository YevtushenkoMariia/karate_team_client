import type { IProfileApi } from "../api/profile.api.interface";
import { profileApiInstance } from "../api/profile.api";
import type { Profile, ProfileDraft } from "../types/profile.types";
import { toProfileUpdateRequest } from "../utils/profile.mapper";

/**
 * Відповідальність сервісу: перевести чернетку форми у контракт API.
 * Помилки не ковтає — підіймає вище, щоб UI показав їх користувачу.
 * Ідентифікатор користувача не передається: сервер бере його з токена.
 */
export class ProfileService {
  private readonly profileApi: IProfileApi;

  constructor(profileApi: IProfileApi) {
    this.profileApi = profileApi;
  }

  public async getProfileData(signal?: AbortSignal): Promise<Profile> {
    return this.profileApi.getProfile(signal);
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
