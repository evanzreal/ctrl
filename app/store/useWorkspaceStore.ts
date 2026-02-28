"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WidgetLayout } from "./useLayoutStore";

// Deep Work: Tasks + Pomodoro no topo, Notes largo no meio, Countdown/Clock/Habits na base
const DEEP_WORK_LAYOUT: WidgetLayout[] = [
  { i: "tasks",     x: 0, y: 0,  w: 7,  h: 7  },
  { i: "pomodoro",  x: 7, y: 0,  w: 5,  h: 7  },
  { i: "notes",     x: 0, y: 7,  w: 12, h: 12 },
  { i: "countdown", x: 0, y: 19, w: 4,  h: 4  },
  { i: "clock",     x: 4, y: 19, w: 4,  h: 4  },
  { i: "habits",    x: 8, y: 19, w: 4,  h: 4  },
];

// Deep Writing: só o Notes, full canvas, sem sidebar
const DEEP_WRITING_LAYOUT: WidgetLayout[] = [
  { i: "notes", x: 0, y: 0, w: 12, h: 20 },
];

export interface WorkspaceConfig {
  id: string;
  name: string;
  visibleWidgets: string[] | null;
  layout: WidgetLayout[] | null;
  hideSidebar: boolean;
  defaultMinimized?: string[]; // widgets que começam minimizados neste workspace
}

export const WORKSPACES: WorkspaceConfig[] = [
  {
    id: "base-camp",
    name: "Base Camp",
    visibleWidgets: null,
    layout: null,
    hideSidebar: false,
  },
  {
    id: "deep-work",
    name: "Deep Work",
    visibleWidgets: ["tasks", "pomodoro", "notes", "countdown", "clock", "habits"],
    layout: DEEP_WORK_LAYOUT,
    hideSidebar: false,
    defaultMinimized: ["countdown", "clock", "habits"],
  },
  {
    id: "deep-writing",
    name: "Deep Writing",
    visibleWidgets: ["notes"],
    layout: DEEP_WRITING_LAYOUT,
    hideSidebar: true,
  },
];

interface WorkspaceState {
  activeId: string;
  sidebarHidden: boolean;
  setWorkspace: (id: string) => void;
  toggleSidebar: () => void;
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      activeId: "base-camp",
      sidebarHidden: false,
      setWorkspace: (id) => {
        const ws = WORKSPACES.find((w) => w.id === id);
        set({ activeId: id, sidebarHidden: ws?.hideSidebar ?? false });
      },
      toggleSidebar: () => set((s) => ({ sidebarHidden: !s.sidebarHidden })),
    }),
    { name: "ctrl_workspace" }
  )
);
