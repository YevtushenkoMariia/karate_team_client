import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "@/features/auth";

type PublicOnlyRouteProps = {
  children: ReactNode;
};

/**
 * Сторінки входу та реєстрації не мають сенсу для залогіненого
 * користувача — відправляємо його на головну.
 */
export default function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}
