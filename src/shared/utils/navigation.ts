import { type Role } from "../types/roles";
import type { AppRoute, NavigationItem } from "../constants/routes";

function isNavigationItem(route: AppRoute): route is NavigationItem {
  return Boolean(route.navLabel && route.icon);
}

/** Пункти сайдбару, доступні цій ролі. */
export function getNavItems(
  role: Role | undefined,
  routes: AppRoute[],
): NavigationItem[] {
  if (!role) {
    return [];
  }

  return routes
    .filter(isNavigationItem)
    .filter((route) => route.allowedRoles.includes(role));
}

export function getNavTitle(pathname: string, routes: AppRoute[]): string {
  const route = routes
    .filter(isNavigationItem)
    .find(
      (item) =>
        pathname === item.path || pathname.startsWith(`${item.path}/`),
    );

  return route?.navLabel ?? "Головна";
}
