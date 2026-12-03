import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";

import { getNavTitle } from "../utils/navigation";
import { APP_ROUTES } from "../constants/routes";

type PageShellProps = {
  title?: string;
  children?: ReactNode;
};

export default function PageShell({ title, children }: PageShellProps) {
  const { pathname } = useLocation();
  const pageTitle = title ?? getNavTitle(pathname, APP_ROUTES);

  return (
    <div>
      <h1
        className="text-page-title"
      >
        {pageTitle}
      </h1>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
