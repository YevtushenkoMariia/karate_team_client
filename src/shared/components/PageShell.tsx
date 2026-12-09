import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

import { getNavTitle } from "../utils/navigation";
import { APP_ROUTES } from "../constants/routes";

import Skeleton from "./Skeleton";

type PageShellProps = {
  title?: string;
  /** Куда веде шлях назад. Без нього посилання немає. */
  backTo?: string;
  /** Підпис шляху назад: називає місце, а не «Назад». */
  backLabel?: string;
  /**
   * Назва ще їде з сервера. Замість неправди на кшталт
   * «Завантаження...» на місці заголовка стоїть скелетон.
   */
  isTitleLoading?: boolean;
  children?: ReactNode;
};

/**
 * Каркас сторінки: шлях назад, заголовок, вміст. Шлях назад стоїть над
 * заголовком, бо читається «куди повернутись → де я», і він лишається
 * на місці, поки назва вантажиться, тому вихід зі сторінки є завжди.
 */
export default function PageShell({
  title,
  backTo,
  backLabel,
  isTitleLoading = false,
  children,
}: PageShellProps) {
  const { pathname } = useLocation();
  const pageTitle = title ?? getNavTitle(pathname, APP_ROUTES);

  return (
    <div>
      {backTo && (
        <Link
          to={backTo}
          className="-ml-2 mb-1 inline-flex items-center gap-2 rounded-xl py-2
            pl-2 pr-4 text-small text-(--dark-grey) transition-colors
            hover:bg-(--hover-nav-bg) hover:text-(--black)"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          {backLabel ?? "Назад"}
        </Link>
      )}

      {isTitleLoading ? (
        <div role="status" aria-live="polite">
          <span className="sr-only">Завантаження назви сторінки</span>
          <Skeleton className="h-8 w-full max-w-[280px] rounded-full sm:h-9" />
        </div>
      ) : (
        <h1 className="text-page-title">{pageTitle}</h1>
      )}

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
