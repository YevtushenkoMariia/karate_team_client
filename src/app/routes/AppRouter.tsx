import { Suspense, lazy, type ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import PageLoader from "@/shared/components/PageLoader";
import { APP_ROUTES, type AppRouteId } from "@/shared/constants/routes";
import { APP_ROLES } from "@/shared/domain";

import AppLayout from "../layout/AppLayout";

import ProtectedRoute from "./ProtectedRoute";
import PublicOnlyRoute from "./PublicOnlyRoute";
import RoleRoute from "./RoleRoute";

// Кожна сторінка — окремий чанк: при першому вході завантажується
// лише те, що справді відкривають.
const Login = lazy(() => import("@/pages/Login"));
const Register = lazy(() => import("@/pages/Register"));
const Home = lazy(() => import("@/pages/Home"));
const Plans = lazy(() => import("@/pages/Plans"));
const Groups = lazy(() => import("@/pages/Groups"));
const GroupInfo = lazy(() => import("@/pages/GroupInfo"));
const Sportsmens = lazy(() => import("@/pages/Sportsmens"));
const Statistics = lazy(() => import("@/pages/Statistics"));
const Messages = lazy(() => import("@/pages/Messages"));
const Profile = lazy(() => import("@/pages/Profile"));
const Settings = lazy(() => import("@/pages/Settings"));
const Support = lazy(() => import("@/pages/Support"));
const UiIdentity = lazy(() => import("@/pages/UiIdentity"));
const NotFound = lazy(() => import("@/pages/NotFound"));

/** Сторінка для кожного маршруту з APP_ROUTES. */
const ROUTE_ELEMENTS: Record<AppRouteId, ReactNode> = {
  home: <Home />,
  plans: <Plans />,
  groups: <Groups />,
  groupInfo: <GroupInfo />,
  sportsmens: <Sportsmens />,
  statistics: <Statistics />,
  messages: <Messages />,
  profile: <Profile />,
  settings: <Settings />,
  support: <Support />,
  uiIdentity: <UiIdentity />,
};

export default function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />

        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          }
        />

        <Route
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={APP_ROLES}>
                <AppLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          {APP_ROUTES.map((route) => (
            <Route
              key={route.id}
              path={route.path}
              element={
                <RoleRoute allowedRoles={route.allowedRoles}>
                  {ROUTE_ELEMENTS[route.id]}
                </RoleRoute>
              }
            />
          ))}
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
