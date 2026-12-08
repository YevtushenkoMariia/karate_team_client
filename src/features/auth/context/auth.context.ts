import { createContext } from "react";

import type { StoredUserData } from "@/shared/types/auth.types";

/** Дані сесії, які віддає /login і /register. */
export type AuthSessionData = {
  token: string;
  refreshToken: string;
  user: StoredUserData;
};

export interface AuthContextValue {
  user: StoredUserData | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (session: AuthSessionData) => void;
  updateUser: (user: StoredUserData) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
