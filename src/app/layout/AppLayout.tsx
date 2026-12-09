import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import ErrorBoundary from "@/shared/components/ErrorBoundary";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { DESKTOP_SIZE } from "@/shared/constants/mediaQuery";

import BottomTabBar from "./BottomTabBar";
import Header from "./Header";
import NavigationSideBar from "./NavigationSideBar";

export default function AppLayout() {
  const { pathname } = useLocation();
  const isDesktop = useMediaQuery(DESKTOP_SIZE);
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarOpen = isDesktop ? desktopOpen : mobileOpen;

  const toggleSidebar = () => {
    if (isDesktop) {
      setDesktopOpen((open) => !open);
    } else {
      setMobileOpen((open) => !open);
    }
  };

  const closeSidebar = () => {
    if (!isDesktop) {
      setMobileOpen(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-(--white)">
      <NavigationSideBar
        open={sidebarOpen}
        isDesktop={isDesktop}
        onClose={closeSidebar}
        onToggle={toggleSidebar}
      />

      {!isDesktop && sidebarOpen && (
        <button
          type="button"
          aria-label="Закрити меню"
          className="fixed inset-0 z-30 bg-(--black)/30 transition-opacity"
          onClick={closeSidebar}
        />
      )}

      <div
        className={`ml-0 flex min-h-screen min-w-0 flex-1 flex-col transition-[margin] duration-300 ${
          desktopOpen ? "lg:ml-64" : "lg:ml-20"
        }`}
      >
        <Header />

        {/* Нижній відступ лишає місце під панель вкладок на мобільному. */}
        <main className="flex-1 overflow-auto bg-(--white) px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pb-6">
          {/* Падіння однієї сторінки не ламає навігацію та шапку. */}
          <ErrorBoundary resetKey={pathname}>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>

      {!isDesktop && (
        <BottomTabBar onMenuClick={toggleSidebar} menuOpen={sidebarOpen} />
      )}
    </div>
  );
}
