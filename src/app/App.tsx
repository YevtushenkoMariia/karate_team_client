import AppRouter from './routes/AppRouter'
import { AuthProvider } from "@/features/auth";
import { ToastProvider } from "@/shared/components/ToastProvider";

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
