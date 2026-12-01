import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppRouter from './routes/AppRouter'
import { AuthProvider } from "@/features/auth";
import { ToastProvider } from "@/shared/components/ToastProvider";

function App() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;
