import { Link } from "react-router-dom";

import { useAuth } from "@/features/auth";
import { getButtonClassName } from "@/shared/components/buttonStyles";

/** 404: раніше будь-який невідомий шлях кидав на /login навіть залогіненого. */
export default function NotFound() {
  const { isAuthenticated } = useAuth();
  const target = isAuthenticated ? "/home" : "/login";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-heading text-6xl font-bold text-(--red)">404</p>
      <h1 className="text-section-title text-(--black)">
        Сторінку не знайдено
      </h1>
      <p className="text-body text-(--dark-grey)">
        Можливо, посилання застаріло або сторінки вже не існує.
      </p>
      <Link to={target} className={getButtonClassName()}>
        {isAuthenticated ? "На головну" : "До входу"}
      </Link>
    </div>
  );
}
