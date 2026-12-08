import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { StoredUserData } from "@/shared/types/auth.types";
import { authStorage, type StoredSession } from "@/shared/services/authStorage";
import { USER_UPDATED_EVENT } from "@/shared/constants/auth.constants";

import { logout as revokeSession } from "../api/auth.api";

import {
  AuthContext,
  type AuthContextValue,
  type AuthSessionData,
} from "./auth.context";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Протермінований токен прибирається ще до першого рендера,
  // тому ProtectedRoute не пустить у застосунок із мертвою сесією.
  const [session, setSession] = useState<StoredSession>(() =>
    authStorage.getSession(),
  );
  const { user, token } = session;

  useEffect(() => {
    const syncAuthState = () => {
      setSession(authStorage.getSession());
    };

    window.addEventListener(USER_UPDATED_EVENT, syncAuthState);
    return () => window.removeEventListener(USER_UPDATED_EVENT, syncAuthState);
  }, []);

  const login = useCallback(
    ({ token: newToken, refreshToken, user: newUser }: AuthSessionData) => {
      authStorage.setTokens({ token: newToken, refreshToken });
      authStorage.setUser(newUser);

      setSession({ token: newToken, user: newUser });
    },
    [],
  );

  /**
   * Локальна сесія завершується одразу, а відкликання refresh-токена
   * летить окремо: якщо сервер недоступний, користувач усе одно має
   * вийти з застосунку.
   */
  const logout = useCallback(() => {
    const refreshToken = authStorage.getRefreshToken();

    authStorage.clear();
    setSession({ token: null, user: null });

    if (refreshToken) {
      void revokeSession(refreshToken).catch(() => undefined);
    }
  }, []);

  const updateUser = useCallback((newUser: StoredUserData) => {
    authStorage.setUser(newUser);
    setSession((previous) => ({ ...previous, user: newUser }));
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
