import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { StoredUserData } from "@/shared/types/auth.types";
import { authStorage } from "../services/authStorage";
import { USER_UPDATED_EVENT } from "@/shared/constants/auth.constants";
import { AuthContext, type AuthContextValue } from "./auth.context";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<StoredUserData | null>(() =>
    authStorage.getUser(),
  );

  const [token, setToken] = useState<string | null>(() =>
    authStorage.getToken(),
  );

  useEffect(() => {
    const syncAuthState = () => {
      setUser(authStorage.getUser());
      setToken(authStorage.getToken());
    };

    window.addEventListener(USER_UPDATED_EVENT, syncAuthState);
    return () => window.removeEventListener(USER_UPDATED_EVENT, syncAuthState);
  }, []);

  const login = useCallback((newToken: string, newUser: StoredUserData) => {
    authStorage.setToken(newToken);
    authStorage.setUser(newUser);

    setToken(newToken);
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    authStorage.clear();

    setToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((newUser: StoredUserData) => {
    authStorage.setUser(newUser);
    setUser(newUser);
  }, []);

  // Стабільне value: Header, Sidebar і Groups перемальовуються
  // лише коли справді змінився користувач або токен.
  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      login,
      logout,
      updateUser,
    }),
    [user, token, login, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
