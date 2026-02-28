"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WidgetLayout } from "./useLayoutStore";

// Deep Work: foco em produtividade — sem quote/ambient/quicklinks
const DEEP_WORK_LAYOUT: WidgetLayout[] = [
  { i: "clock",     x: 0, y: 0, w: 3, h: 3 },
  { i: "countdown", x: 3, y: 0, w: 4, h: 3 },
  { i: "pomodoro",  x: 7, y: 0, w: 5, h: 3 },
  { i: "tasks",     x: 0, y: 3, w: 7, h: 6 },
  { i: "habits",    x: 7, y: 3, w: 5, h: 6 },
  { i: "notes",     x: 0, y: 9, w: 12, h: 4 },
];

// Deep Writing: só o Notes, full canvas, sem sidebar
const DEEP_WRITING_LAYOUT: WidgetLayout[] = [
  { i: "notes", x: 0, y: 0, w: 12, h: 20 },
];

export interface WorkspaceConfig {
  id: string;
  name: string;
  visibleWidgets: string[] | null; // null = todos
  layout: WidgetLayout[] | null;   // null = usa layout salvo do usuário
  hideSidebar: boolean;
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
    visibleWidgets: ["clock", "pomodoro", "tasks", "habits", "notes", "countdown"],
    layout: DEEP_WORK_LAYOUT,
    hideSidebar: false,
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
