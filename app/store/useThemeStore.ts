"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeId = "green" | "amber" | "cyan" | "purple";

export interface Theme {
  id: ThemeId;
  label: string;
  accent: string;
  accentDim: string;
  accentGlow: string;
}

export const THEMES: Theme[] = [
  { id: "green",  label: "Green",  accent: "#c8f464", accentDim: "rgba(200,244,100,0.08)", accentGlow: "rgba(200,244,100,0.15)" },
  { id: "amber",  label: "Amber",  accent: "#f59e0b", accentDim: "rgba(245,158,11,0.08)",  accentGlow: "rgba(245,158,11,0.15)"  },
  { id: "cyan",   label: "Cyan",   accent: "#22d3ee", accentDim: "rgba(34,211,238,0.08)",  accentGlow: "rgba(34,211,238,0.15)"  },
  { id: "purple", label: "Purple", accent: "#a78bfa", accentDim: "rgba(167,139,250,0.08)", accentGlow: "rgba(167,139,250,0.15)" },
];

interface ThemeState {
  activeId: ThemeId;
  setTheme: (id: ThemeId) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      activeId: "green",
      setTheme: (id) => {
        const theme = THEMES.find((t) => t.id === id)!;
        document.documentElement.style.setProperty("--accent", theme.accent);
        document.documentElement.style.setProperty("--accent-dim", theme.accentDim);
        document.documentElement.style.setProperty("--accent-glow", theme.accentGlow);
        set({ activeId: id });
      },
    }),
    { name: "ctrl_theme" }
  )
);
