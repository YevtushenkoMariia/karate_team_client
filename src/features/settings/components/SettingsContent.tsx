import clsx from "clsx";
import { LifeBuoy, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "@/features/auth";
import Button from "@/shared/components/Button";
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
              "flex w-full items-center gap-4 p-4 sm:max-w-md sm:p-5",
              "transition hover:border-(--red) hover:shadow-md",
            ),
          )}
        >
          <span className="shrink-0 rounded-full bg-(--avatar-bg) p-3 text-(--red)">
            <LifeBuoy aria-hidden="true" className="h-6 w-6" />
          </span>
          <span className="min-w-0">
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
        <Button
          icon={<LogOut aria-hidden="true" className="h-4 w-4" />}
          onClick={handleLogout}
        >
          Вийти
        </Button>
      </section>
    </div>
  );
}
