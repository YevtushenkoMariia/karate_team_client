import { createContext } from "react";

export type ToastContextValue = {
  showError: (message: string) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);
