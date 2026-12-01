import { useEffect, useState, type ReactNode } from "react";

import type { StoredUserData } from "@/shared/types/auth.types";
import { authStorage } from "../services/authStorage";
import { USER_UPDATED_EVENT } from "@/shared/constants/auth.constants";
import { AuthContext } from "./auth.context";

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

  const isAuthenticated = Boolean(token && user);

  const login = (newToken: string, newUser: StoredUserData) => {
    authStorage.setToken(newToken);
    authStorage.setUser(newUser);

    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    authStorage.clear();

    setToken(null);
    setUser(null);
  };

  const updateUser = (newUser: StoredUserData) => {
    authStorage.setUser(newUser);
    setUser(newUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
