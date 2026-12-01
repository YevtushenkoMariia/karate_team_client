
import type { Role } from "@/shared/types/roles";
import type { StoredUserData } from "@/shared/types/auth.types";

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  role: Role;
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type AuthUserDto = Omit<StoredUserData, "id"> & {
  id: string | number;
};

export type LoginResponse =
  | {
      success: true;
      token: string;
      user: AuthUserDto;
    }
  | {
      success: false;
      message?: string;
    };

export type RegisterResponse =
  | {
      success: true;
      token: string;
      user: AuthUserDto;
    }
  | {
      success: false;
      message?: string;
    };

export type { StoredUserData };