"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface MinimizeState {
  minimized: string[];
  savedHeights: Record<string, number>;
  // Toggle minimize: salva h atual e minimiza, ou restaura h salvo
  toggle: (id: string, currentH: number) => void;
  // Garante que determinados widgets estejam minimizados (usado por workspaces com defaultMinimized)
  ensureMinimized: (ids: string[], heights: Record<string, number>) => void;
}

export const useMinimizeStore = create<MinimizeState>()(
  persist(
    (set, get) => ({
      minimized: [],
      savedHeights: {},
      toggle: (id, currentH) => {
        const { minimized, savedHeights } = get();
        if (minimized.includes(id)) {
          // Restaura
          const newMinimized = minimized.filter((m) => m !== id);
          const newSavedHeights = { ...savedHeights };
          delete newSavedHeights[id];
          set({ minimized: newMinimized, savedHeights: newSavedHeights });
        } else {
          // Minimiza
          set({
            minimized: [...minimized, id],
            savedHeights: { ...savedHeights, [id]: currentH },
          });
        }
      },
      ensureMinimized: (ids, heights) => {
        const { minimized, savedHeights } = get();
        const toAdd = ids.filter((id) => !minimized.includes(id));
        if (toAdd.length === 0) return;
        set({
          minimized: [...minimized, ...toAdd],
          savedHeights: { ...savedHeights, ...Object.fromEntries(toAdd.map((id) => [id, heights[id] ?? 4])) },
        });
      },
    }),
    { name: "ctrl_minimize" }
  )
);
