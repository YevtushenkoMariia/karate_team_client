import { Navigate, Route, Routes } from "react-router-dom";

import Login from "@/pages/Login";
import Register from "@/pages/Register";
import AppLayout from "../layout/AppLayout";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import { ROUTE_ELEMENTS } from "./routeElements";

import { APP_ROUTES } from "@/shared/constants/routes";
import { APP_ROLES } from "@/shared/constants/appRoles";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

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

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
