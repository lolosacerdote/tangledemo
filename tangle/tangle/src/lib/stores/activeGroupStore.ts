import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ActiveGroupState {
  groupId: string | null;
  setGroupId: (id: string | null) => void;
}

export const useActiveGroupStore = create<ActiveGroupState>()(
  persist(
    (set) => ({
      groupId: null,
      setGroupId: (id) => set({ groupId: id }),
    }),
    {
      name: "tangle.activeGroup",
    }
  )
);
