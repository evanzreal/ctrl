"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// mirrors react-grid-layout's Layout interface
export interface WidgetLayout {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
  static?: boolean;
  isDraggable?: boolean;
  isResizable?: boolean;
}

//  ROW 1 (y=0, h=3 ~140px) — info/quick widgets
//  ROW 2 (y=3, h=5 ~240px) — main productivity widgets
//  ROW 3 (y=8, h=3 ~140px) — utility/secondary widgets
//  Total ~540px — fits in a standard viewport without scrolling
export const DEFAULT_LAYOUT: WidgetLayout[] = [
  { i: "clock",      x: 0,  y: 0, w: 3, h: 3 },
  { i: "quote",      x: 3,  y: 0, w: 5, h: 3 },
  { i: "countdown",  x: 8,  y: 0, w: 4, h: 3 },

  { i: "pomodoro",   x: 0,  y: 3, w: 4, h: 5 },
  { i: "tasks",      x: 4,  y: 3, w: 5, h: 5 },
  { i: "habits",     x: 9,  y: 3, w: 3, h: 5 },

  { i: "notes",      x: 0,  y: 8, w: 5, h: 3 },
  { i: "ambient",    x: 5,  y: 8, w: 4, h: 3 },
  { i: "quicklinks", x: 9,  y: 8, w: 3, h: 3 },
];

interface LayoutState {
  layout: WidgetLayout[];
  setLayout: (l: WidgetLayout[]) => void;
  resetLayout: () => void;
}

export const useLayoutStore = create<LayoutState>()(
  persist(
    (set) => ({
      layout: DEFAULT_LAYOUT,
      setLayout: (layout) => set({ layout }),
      resetLayout: () => set({ layout: DEFAULT_LAYOUT }),
    }),
    {
      name: "ctrl_layout",
      version: 4,
      // reset to compact default layout on any version upgrade
      migrate: () => ({ layout: DEFAULT_LAYOUT }),
    }
  )
);
