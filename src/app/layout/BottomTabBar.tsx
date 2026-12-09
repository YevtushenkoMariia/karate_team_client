import { Menu } from "lucide-react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";

import { APP_ROUTES } from "@/shared/constants/routes";
import { useAuth } from "@/features/auth";
import { getMobileTabs } from "@/shared/utils/navigation";

type BottomTabBarProps = {
  /** Відкрити меню з рештою розділів. */
  onMenuClick: () => void;
  /** Меню вже відкрите — щоб скрінридер знав стан кнопки. */
  menuOpen: boolean;
};

const TAB_CLASSNAME =
  "flex h-full flex-1 flex-col items-center justify-center gap-1 px-1 transition-colors";

/**
 * Нижня панель навігації на мобільному: чотири найчастіші розділи плюс
 * «Меню» з рештою. Мобільна версія основна, а раніше будь-який перехід
 * забирав два тапи — відкрити бургер і вибрати пункт. Бургер із шапки
 * переїхав сюди, тому навігація лишається в одному місці.
 */
export default function BottomTabBar({
  onMenuClick,
  menuOpen,
}: BottomTabBarProps) {
  const { user } = useAuth();
  const tabs = getMobileTabs(user?.role, APP_ROUTES);

  return (
    <nav
      aria-label="Основні розділи"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-(--border-soft)
        bg-(--white) pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="flex h-14 items-stretch">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <li key={tab.id} className="flex flex-1">
              <NavLink
                to={tab.path}
                className={({ isActive }) =>
                  clsx(
                    TAB_CLASSNAME,
                    isActive
                      ? "text-(--dark-red)"
                      : "text-(--dark-grey) hover:text-(--black)",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                      strokeWidth={isActive ? 2.25 : 1.75}
                    />
                    <span
                      className={clsx(
                        "w-full truncate text-center text-label font-bold",
                        isActive && "text-(--dark-red)",
                      )}
                    >
                      {tab.navLabel}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          );
        })}

        <li className="flex flex-1">
          <button
            type="button"
            onClick={onMenuClick}
            aria-expanded={menuOpen}
            className={clsx(
              TAB_CLASSNAME,
              menuOpen
                ? "text-(--dark-red)"
                : "text-(--dark-grey) hover:text-(--black)",
            )}
          >
            <Menu
              aria-hidden="true"
              className="h-5 w-5 shrink-0"
              strokeWidth={menuOpen ? 2.25 : 1.75}
            />
            <span
              className={clsx(
                "text-label font-bold",
                menuOpen && "text-(--dark-red)",
              )}
            >
              Меню
            </span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
