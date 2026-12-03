"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "info") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);

      // 4 second por toast nijei remove hoye jabe
      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast],
  );

  const toast = {
    success: (msg) => showToast(msg, "success"),
    error: (msg) => showToast(msg, "error"),
    info: (msg) => showToast(msg, "info"),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}

      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-[100] flex max-w-sm flex-col gap-2.5"
      >
        {toasts.map((item) => {
          const styles =
            item.type === "success"
              ? "border-[#347C68]/30 bg-white text-[#172B4D] dark:border-[#347C68]/50 dark:bg-[#19202C] dark:text-white"
              : item.type === "error"
                ? "border-[#B94B55]/30 bg-white text-[#172B4D] dark:border-[#B94B55]/50 dark:bg-[#19202C] dark:text-white"
                : "border-[#496B9A]/30 bg-white text-[#172B4D] dark:border-[#496B9A]/50 dark:bg-[#19202C] dark:text-white";

          const Icon =
            item.type === "success"
              ? CheckCircle2
              : item.type === "error"
                ? AlertCircle
                : Info;

          const iconColor =
            item.type === "success"
              ? "text-[#347C68]"
              : item.type === "error"
                ? "text-[#B94B55]"
                : "text-[#496B9A]";

          return (
            <div
              key={item.id}
              role="status"
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg transition ${styles}`}
            >
              <Icon size={18} className={`mt-0.5 shrink-0 ${iconColor}`} />
              <p className="flex-1 text-sm font-medium leading-snug">
                {item.message}
              </p>
              <button
                type="button"
                onClick={() => removeToast(item.id)}
                aria-label="Close notification"
                className="rounded p-0.5 text-[#667085] transition hover:text-[#172B4D] dark:text-[#CBD5E1] dark:hover:text-white"
              >
                <X size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
