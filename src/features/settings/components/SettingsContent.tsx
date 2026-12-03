import clsx from "clsx";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/features/auth";

export default function SettingsContent() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-full">
      <button
        type="button"
        className={clsx(
          "inline-flex items-center gap-2 rounded-full bg-(--red) px-8 py-2",
          "text-button text-white transition hover:bg-(--middle-red)",
        )}
        onClick={handleLogout}
      >
        <LogOut className="h-4 w-4" />
        Вийти
      </button>
    </div>
  );
}
