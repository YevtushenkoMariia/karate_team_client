import clsx from "clsx";
import { LifeBuoy, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "@/features/auth";
import { getCardClassName } from "@/shared/components/cardStyles";
import { ROUTE_PATHS } from "@/shared/constants/routes";

export default function SettingsContent() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-full space-y-8">
      <section className="space-y-3">
        <h2 className="text-section-title text-(--black)">Допомога</h2>
        <Link
          to={ROUTE_PATHS.support}
          className={getCardClassName(
            clsx(
              "flex aspect-square w-full max-w-[200px] flex-col items-start justify-between p-5",
              "transition hover:border-(--red) hover:shadow-md",
            ),
          )}
        >
          <span className="rounded-full bg-(--avatar-bg) p-3 text-(--red)">
            <LifeBuoy aria-hidden="true" className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-button text-(--black)">
              Написати в підтримку
            </span>
            <span className="block text-small text-(--dark-grey)">
              Помилка, питання або пропозиція
            </span>
          </span>
        </Link>
      </section>

      <section className="space-y-3">
        <h2 className="text-section-title text-(--black)">Акаунт</h2>
        <button
          type="button"
          className={clsx(
            "inline-flex items-center gap-2 rounded-full bg-(--red) px-8 py-2",
            "text-button text-(--white) transition hover:bg-(--middle-red)",
          )}
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Вийти
        </button>
      </section>
    </div>
  );
}
