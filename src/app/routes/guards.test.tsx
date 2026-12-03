/** @vitest-environment happy-dom */
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";

import { AuthProvider } from "@/features/auth";
import { authStorage } from "@/shared/services/authStorage";
import type { StoredUserData } from "@/shared/types/auth.types";
import { createJwt } from "@/test/jwt";

import ProtectedRoute from "./ProtectedRoute";
import PublicOnlyRoute from "./PublicOnlyRoute";
import RoleRoute from "./RoleRoute";

const SPORTSMAN: StoredUserData = {
  id: "11111111-1111-1111-1111-111111111111",
  role: "SPORTSMAN",
  name: "Марія",
  surname: "Євтушенко",
};

function signIn(user: StoredUserData = SPORTSMAN) {
  authStorage.setToken(createJwt(3600));
  authStorage.setUser(user);
}

function renderRoutes(initialPath: string) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/login" element={<p>Сторінка входу</p>} />
          <Route path="/home" element={<p>Головна</p>} />
          <Route
            path="/secret"
            element={
              <ProtectedRoute>
                <p>Захищений вміст</p>
              </ProtectedRoute>
            }
          />
          <Route
            path="/coach-only"
            element={
              <RoleRoute allowedRoles={["COACH", "ADMIN"]}>
                <p>Сторінка тренера</p>
              </RoleRoute>
            }
          />
          <Route
            path="/public-only"
            element={
              <PublicOnlyRoute>
                <p>Форма входу</p>
              </PublicOnlyRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("відправляє неавторизованого на /login", () => {
    renderRoutes("/secret");

    expect(screen.getByText("Сторінка входу")).toBeInTheDocument();
  });

  it("пускає авторизованого", () => {
    signIn();

    renderRoutes("/secret");

    expect(screen.getByText("Захищений вміст")).toBeInTheDocument();
  });
});

describe("RoleRoute", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("не пускає спортсмена на сторінку тренера", () => {
    signIn();

    renderRoutes("/coach-only");

    expect(screen.getByText("Головна")).toBeInTheDocument();
  });

  it("пускає тренера", () => {
    signIn({ ...SPORTSMAN, role: "COACH" });

    renderRoutes("/coach-only");

    expect(screen.getByText("Сторінка тренера")).toBeInTheDocument();
  });
});

describe("PublicOnlyRoute", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("показує форму входу неавторизованому", () => {
    renderRoutes("/public-only");

    expect(screen.getByText("Форма входу")).toBeInTheDocument();
  });

  it("відправляє авторизованого на /home", () => {
    signIn();

    renderRoutes("/public-only");

    expect(screen.getByText("Головна")).toBeInTheDocument();
  });
});
