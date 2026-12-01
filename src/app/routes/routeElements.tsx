import type { ReactNode } from "react";

import Home from "@/pages/Home";
import Plans from "@/pages/Plans";
import Groups from "@/pages/Groups";
import GroupInfo from "@/pages/GroupInfo";
import Sportsmens from "@/pages/Sportsmens";
import Statistics from "@/pages/Statistics";
import Messages from "@/pages/Messages";
import Profile from "@/pages/Profile";
import Settings from "@/pages/Settings";
import type { AppRouteId } from "@/shared/constants/routes";

/** Сторінка для кожного маршруту з APP_ROUTES. */
export const ROUTE_ELEMENTS: Record<AppRouteId, ReactNode> = {
  home: <Home />,
  plans: <Plans />,
  groups: <Groups />,
  groupInfo: <GroupInfo />,
  sportsmens: <Sportsmens />,
  statistics: <Statistics />,
  messages: <Messages />,
  profile: <Profile />,
  settings: <Settings />,
};
