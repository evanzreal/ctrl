"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface QuickLink {
  id: string;
  name: string;
  url: string;
}

interface QuickLinksState {
  links: QuickLink[];
  add: (name: string, url: string) => void;
  remove: (id: string) => void;
}

export const useQuickLinksStore = create<QuickLinksState>()(
  persist(
    (set) => ({
      links: [
        { id: "1", name: "GitHub", url: "https://github.com" },
        { id: "2", name: "Linear", url: "https://linear.app" },
        { id: "3", name: "Notion", url: "https://notion.so" },
      ],
      add: (name, url) =>
        set((s) => ({
          links: [...s.links, { id: Date.now().toString(), name, url: url.startsWith("http") ? url : `https://${url}` }],
        })),
      remove: (id) => set((s) => ({ links: s.links.filter((l) => l.id !== id) })),
    }),
    { name: "ctrl_quicklinks" }
  )
);
