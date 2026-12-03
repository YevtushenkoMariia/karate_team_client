import { createContext } from "react";

import type { StoredUserData } from "@/shared/types/auth.types";

export interface AuthContextValue {
  user: StoredUserData | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: StoredUserData) => void;
  updateUser: (user: StoredUserData) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
