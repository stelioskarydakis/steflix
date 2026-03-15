"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import { toast } from "sonner";

type ToastContextValue = {
  showToast: (message: string) => void;
  showSuccessToast: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const showToast = useCallback((message: string) => {
    toast.error(message);
  }, []);

  const showSuccessToast = useCallback((message: string) => {
    toast.success(message);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, showSuccessToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
