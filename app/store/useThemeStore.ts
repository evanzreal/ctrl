"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeId = "green" | "amber" | "cyan" | "purple";
export type ColorMode = "dark" | "light";

export interface Theme {
  id: ThemeId;
  label: string;
  // accent values for each mode
  dark:  { accent: string; accentDim: string; accentGlow: string };
  light: { accent: string; accentDim: string; accentGlow: string };
}

export const THEMES: Theme[] = [
  {
    id: "green", label: "Green",
    dark:  { accent: "#c8f464", accentDim: "rgba(200,244,100,0.08)", accentGlow: "rgba(200,244,100,0.15)" },
    light: { accent: "#4a7c00", accentDim: "rgba(74,124,0,0.1)",     accentGlow: "rgba(74,124,0,0.18)"    },
  },
  {
    id: "amber", label: "Amber",
    dark:  { accent: "#f59e0b", accentDim: "rgba(245,158,11,0.08)",  accentGlow: "rgba(245,158,11,0.15)"  },
    light: { accent: "#c2700a", accentDim: "rgba(194,112,10,0.1)",   accentGlow: "rgba(194,112,10,0.18)"  },
  },
  {
    id: "cyan", label: "Cyan",
    dark:  { accent: "#22d3ee", accentDim: "rgba(34,211,238,0.08)",  accentGlow: "rgba(34,211,238,0.15)"  },
    light: { accent: "#0077a3", accentDim: "rgba(0,119,163,0.1)",    accentGlow: "rgba(0,119,163,0.18)"   },
  },
  {
    id: "purple", label: "Purple",
    dark:  { accent: "#a78bfa", accentDim: "rgba(167,139,250,0.08)", accentGlow: "rgba(167,139,250,0.15)" },
    light: { accent: "#6d28d9", accentDim: "rgba(109,40,217,0.1)",   accentGlow: "rgba(109,40,217,0.18)"  },
  },
];

function applyAccent(theme: Theme, mode: ColorMode) {
  const v = theme[mode];
  document.documentElement.style.setProperty("--accent",      v.accent);
  document.documentElement.style.setProperty("--accent-dim",  v.accentDim);
  document.documentElement.style.setProperty("--accent-glow", v.accentGlow);
}

interface ThemeState {
  activeId: ThemeId;
  colorMode: ColorMode;
  setTheme: (id: ThemeId) => void;
  toggleColorMode: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      activeId: "green",
      colorMode: "dark",
      setTheme: (id) => {
        const theme = THEMES.find((t) => t.id === id)!;
        applyAccent(theme, get().colorMode);
        set({ activeId: id });
      },
      toggleColorMode: () => {
        const next: ColorMode = get().colorMode === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-mode", next);
        const theme = THEMES.find((t) => t.id === get().activeId)!;
        applyAccent(theme, next);
        set({ colorMode: next });
      },
    }),
    { name: "ctrl_theme" }
  )
);
