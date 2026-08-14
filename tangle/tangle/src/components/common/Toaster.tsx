"use client";

import { useToastStore } from "@/lib/stores/toastStore";
import { cn } from "@/lib/utils";

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 left-1/2 z-[100] flex -translate-x-1/2 flex-col gap-2 md:bottom-6">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "rounded-[var(--radius-md)] px-4 py-2.5 text-sm font-medium text-white shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-[180ms]",
            t.variant === "success" ? "bg-[var(--primary)]" : "bg-[var(--error)]"
          )}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
