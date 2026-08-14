"use client";

import { Plus } from "lucide-react";
import { useUiStore } from "@/lib/stores/uiStore";

export function FloatingCreateButton() {
  const setCreateDialogOpen = useUiStore((s) => s.setCreateDialogOpen);

  return (
    <button
      aria-label="Crear"
      onClick={() => setCreateDialogOpen(true)}
      className="fixed bottom-20 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-contrast)] transition-transform duration-[120ms] active:scale-95 md:bottom-8 md:right-8"
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      <Plus size={24} strokeWidth={1.75} />
    </button>
  );
}
