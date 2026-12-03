import { register } from "../api/auth.api";
import { login } from "../api/auth.api";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth.types";
import { AuthValidationError } from "../utils/authErrors";

/**
 * Відповідальність сервісу — правила, яких немає в API:
 * збіг паролів і мінімальна довжина імені та прізвища.
 * Усе інше валідує сервер, а помилки доходять до UI без змін.
 */
export class AuthService {
  private IsNamesValid(name: string): boolean {
    return name !== null && name !== "" && name.length >= 2;
  }

  private IsPasswordEqual(password: string, confirmPassword: string): boolean {
    return password === confirmPassword;
  }

  public async register(data: RegisterRequest): Promise<RegisterResponse> {
    if (!this.IsPasswordEqual(data.password, data.confirmPassword)) {
      throw new AuthValidationError("confirmPassword", "Паролі не збігаються");
    }

    if (!this.IsNamesValid(data.name)) {
      throw new AuthValidationError(
        "name",
        "Ім’я має містити щонайменше 2 символи",
      );
    }

    if (!this.IsNamesValid(data.surname)) {
      throw new AuthValidationError(
        "surname",
        "Прізвище має містити щонайменше 2 символи",
      );
    }

    return register(data);
  }

  public async login(data: LoginRequest): Promise<LoginResponse> {
    return login(data);
  }
}

export const authService = new AuthService();
