import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AlertCircle, X } from "lucide-react";

import { ToastContext } from "../contexts/ToastContext";

type ErrorToast = {
  id: number;
  message: string;
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ErrorToast | null>(null);
  const nextToastId = useRef(0);

  const showError = useCallback((message: string) => {
    nextToastId.current += 1;
    setToast({ id: nextToastId.current, message });
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setToast((currentToast) =>
        currentToast?.id === toast.id ? null : currentToast,
      );
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const dismissToast = () => setToast(null);

  return (
    <ToastContext.Provider value={{ showError }}>
      {children}
      {toast && (
        <div
          key={toast.id}
          className="toast-slide-in fixed right-4 top-4 z-[100] flex w-[calc(100vw-2rem)] max-w-sm items-start gap-3 rounded-xl border border-(--pink) bg-(--white) px-4 py-3 text-(--black) shadow-lg"
          role="alert"
          aria-live="assertive"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-(--red)"
          />
          <p className="flex-1 text-sm font-medium">{toast.message}</p>
          <button
            type="button"
            onClick={dismissToast}
            className="rounded p-1 text-(--dark-grey) transition-colors hover:bg-(--hover-nav-bg) hover:text-(--black)"
            aria-label="Закрити повідомлення"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}
