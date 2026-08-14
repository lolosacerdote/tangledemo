import { create } from "zustand";

interface UiState {
  createDialogOpen: boolean;
  setCreateDialogOpen: (open: boolean) => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}

export const useUiStore = create<UiState>((set) => ({
  createDialogOpen: false,
  setCreateDialogOpen: (open) => set({ createDialogOpen: open }),
  theme: "light",
  setTheme: (theme) => set({ theme }),
}));
