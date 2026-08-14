import { create } from "zustand";

export type ToastVariant = "success" | "error";

interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastState {
  toasts: Toast[];
  push: (message: string, variant?: ToastVariant) => void;
  dismiss: (id: string) => void;
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, variant = "success") =>
    set((state) => {
      const id = crypto.randomUUID();
      setTimeout(() => {
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
      }, 3000);
      return { toasts: [...state.toasts, { id, message, variant }] };
    }),
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

// Copys exactos §6
export const COPY = {
  success: "Listo. Guardado ✔",
  error: "Ups, algo salió mal. Probá de nuevo 🧶",
  confirmDelete: "¿Seguro? Esta acción no se puede deshacer.",
  emptyHome: "Todavía no tenés grupos. Creá el primero con tus amigos 💫",
  emptyPosts: "Aún no hay publicaciones. Rompé el hielo con un primer post.",
  emptyEvents: "Sin eventos próximos. ¿Armamos algo?",
};
