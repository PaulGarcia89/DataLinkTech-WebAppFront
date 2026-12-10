"use client";

import { useState, useCallback, createContext, useContext, ReactNode } from "react";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  toasts: Toast[];
  showToast: (message: string, type: ToastType) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children?: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 6000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, showToast, dismissToast }}>
      {children ?? null}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  // During static generation, context may not be available
  // Return a no-op implementation that works at build time
  if (!context) {
    return {
      toasts: [],
      showToast: () => {},
      dismissToast: () => {},
    };
  }
  return context;
}

function ToastContainer({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: string) => void }) {
  if (toasts.length === 0) return null;

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
  };

  const getColorClass = (type: ToastType) => {
    switch (type) {
      case "success":
        return "border-emerald-500 bg-emerald-50 text-emerald-900";
      case "error":
        return "border-rose-500 bg-rose-50 text-rose-900";
      case "info":
        return "border-blue-500 bg-blue-50 text-blue-900";
      default:
        return "border-blue-500 bg-blue-50 text-blue-900";
    }
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        const colorClass = getColorClass(toast.type);
        return (
          <div
            key={toast.id}
            className={"pointer-events-auto flex items-start gap-3 p-4 rounded-lg border min-w-[300px] max-w-[420px] shadow-lg animate-slide-in " + colorClass}
            role="alert"
          >
            <Icon className="flex-shrink-0 mt-0.5 size-5" aria-hidden="true" />
            <p className="flex-1 text-sm leading-relaxed">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="flex-shrink-0 text-current/60 hover:text-current transition-colors"
              aria-label="Cerrar notificación"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}