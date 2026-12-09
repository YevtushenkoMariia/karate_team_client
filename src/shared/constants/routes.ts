import {
  Home,
  Calendar,
  Users,
  PersonStanding,
  ChartColumn,
  MessageSquare,
  User,
  Settings,
  Palette,
  type LucideIcon,
} from "lucide-react";

import type { Role } from "../domain";
import { APP_ROLES } from "../domain";

export type AppRouteId =
  | "home"
  | "plans"
  | "groups"
  | "groupInfo"
  | "sportsmens"
  | "statistics"
  | "messages"
  | "profile"
  | "settings"
  | "support"
  | "uiIdentity";

/**
 * Єдине джерело правди про захищені маршрути: шлях, доступні ролі
 * та (якщо пункт показуємо в сайдбарі) підпис і іконка.
 * Елементи сторінок додає app/routes/routeElements.tsx — shared не має
 * залежати від pages.
 */
export type AppRoute = {
  id: AppRouteId;
  path: string;
  allowedRoles: Role[];
  navLabel?: string;
  icon?: LucideIcon;
};

export const APP_ROUTES: AppRoute[] = [
  {
    id: "home",
    path: "/home",
    allowedRoles: APP_ROLES,
    navLabel: "Головна",
    icon: Home,
  },
  {
    id: "plans",
    path: "/plans",
    allowedRoles: APP_ROLES,
    navLabel: "Плани",
    icon: Calendar,
  },
  {
    id: "groups",
    path: "/groups",
    allowedRoles: APP_ROLES,
    navLabel: "Групи",
    icon: Users,
  },
  {
    // Сторінка конкретної групи у сайдбарі не потрібна.
    id: "groupInfo",
    path: "/groups/:groupId",
    allowedRoles: APP_ROLES,
  },
  {
    id: "sportsmens",
    path: "/sportsmens",
    allowedRoles: ["ADMIN", "COACH"],
    navLabel: "Спортсмени",
    icon: PersonStanding,
  },
  {
    id: "statistics",
    path: "/statistics",
    allowedRoles: APP_ROLES,
    navLabel: "Статистика",
    icon: ChartColumn,
  },
  {
    id: "messages",
    path: "/messages",
    allowedRoles: APP_ROLES,
    navLabel: "Повідомлення",
    icon: MessageSquare,
  },
  {
    id: "profile",
    path: "/profile",
    allowedRoles: APP_ROLES,
    navLabel: "Профіль",
    icon: User,
  },
  {
    id: "settings",
    path: "/settings",
    allowedRoles: APP_ROLES,
    navLabel: "Налаштування",
    icon: Settings,
  },
  {
    // Відкривається з «Налаштувань», тому в сайдбарі не дублюється.
    id: "support",
    path: "/support",
    allowedRoles: APP_ROLES,
  },
  {
    id: "uiIdentity",
    path: "/ui-identity",
    allowedRoles: ["ADMIN"],
    navLabel: "UI Identity",
    icon: Palette,
  },
];

/** Шляхи за id: щоб посилання в коді не писалися рядком. */
export const ROUTE_PATHS = Object.fromEntries(
  APP_ROUTES.map((route) => [route.id, route.path]),
) as Record<AppRouteId, string>;

/** Пункт сайдбару — маршрут, у якого є підпис і іконка. */
export type NavigationItem = AppRoute & {
  navLabel: string;
  icon: LucideIcon;
};

/**
 * Порядок пунктів у нижній панелі на мобільному: беремо перші чотири,
 * доступні ролі, п'ятий слот займає «Меню». Тому спортсмен отримує
 * «Статистику», а тренер — «Спортсменів», і правило лишається даними,
 * а не умовами в компоненті.
 */
export const MOBILE_TAB_ORDER: AppRouteId[] = [
  "home",
  "plans",
  "groups",
  "sportsmens",
  "statistics",
  "messages",
];

/** Скільки розділів вміщується в панель поруч із «Меню» на 360px. */
export const MOBILE_TAB_LIMIT = 4;
