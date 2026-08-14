import { create } from "zustand";
import type { User } from "@/types/db";

export type AuthStatus = "unauthenticated" | "authenticating" | "authenticated";

interface AuthState {
  status: AuthStatus;
  profile: User | null;
  setStatus: (status: AuthStatus) => void;
  setProfile: (profile: User | null) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  status: "unauthenticated",
  profile: null,
  setStatus: (status) => set({ status }),
  setProfile: (profile) => set({ profile }),
  reset: () => set({ status: "unauthenticated", profile: null }),
}));
