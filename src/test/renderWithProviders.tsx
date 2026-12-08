import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";

import { AuthProvider } from "@/features/auth";
import { ToastProvider } from "@/shared/components/ToastProvider";

type Options = {
  route?: string;
};

/** Рендер із провайдерами, які є в App: query, тости, auth, роутер. */
export function renderWithProviders(
  ui: ReactNode,
  { route = "/" }: Options = {},
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>,
  );
}
