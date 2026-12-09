import { type Role } from "../domain";
import type { AppRoute, NavigationItem } from "../constants/routes";
import { MOBILE_TAB_LIMIT, MOBILE_TAB_ORDER } from "../constants/routes";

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

/**
 * Розділи для нижньої панелі на мобільному: порядок задає
 * `MOBILE_TAB_ORDER`, недоступні ролі пункти просто випадають.
 */
export function getMobileTabs(
  role: Role | undefined,
  routes: AppRoute[],
): NavigationItem[] {
  const available = getNavItems(role, routes);

  return MOBILE_TAB_ORDER.map((id) => available.find((item) => item.id === id))
    .filter((item): item is NavigationItem => Boolean(item))
    .slice(0, MOBILE_TAB_LIMIT);
}

export function getNavTitle(pathname: string, routes: AppRoute[]): string {
  const route = routes
    .filter(isNavigationItem)
    .find(
      (item) => pathname === item.path || pathname.startsWith(`${item.path}/`),
    );

  return route?.navLabel ?? "Головна";
}
