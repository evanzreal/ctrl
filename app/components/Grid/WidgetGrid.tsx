"use client";
import { useMemo, useRef, useState, useEffect } from "react";
import { GridLayout, verticalCompactor } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { useLayoutStore, type WidgetLayout } from "@/app/store/useLayoutStore";
import { useWorkspaceStore, WORKSPACES } from "@/app/store/useWorkspaceStore";
import { useMinimizeStore } from "@/app/store/useMinimizeStore";
import { useClock } from "@/app/hooks/useClock";
import { ClockWidget } from "@/app/components/widgets/ClockWidget";
import { PomodoroWidget } from "@/app/components/widgets/PomodoroWidget";
import { TasksWidget } from "@/app/components/widgets/TasksWidget";
import { HabitsWidget } from "@/app/components/widgets/HabitsWidget";
import { NotesWidget } from "@/app/components/widgets/NotesWidget";
import { QuoteWidget } from "@/app/components/widgets/QuoteWidget";
import { QuickLinksWidget } from "@/app/components/widgets/QuickLinksWidget";
import { CountdownWidget } from "@/app/components/widgets/CountdownWidget";
import { AmbientWidget } from "@/app/components/widgets/AmbientWidget";
import styles from "./WidgetGrid.module.css";

const WIDGETS: Record<string, React.ReactNode> = {
  clock:      <ClockWidget />,
  pomodoro:   <PomodoroWidget />,
  tasks:      <TasksWidget />,
  habits:     <HabitsWidget />,
  notes:      <NotesWidget />,
  quote:      <QuoteWidget />,
  quicklinks: <QuickLinksWidget />,
  countdown:  <CountdownWidget />,
  ambient:    <AmbientWidget />,
};

export function WidgetGrid() {
  const { layout, setLayout } = useLayoutStore();
  const { activeId } = useWorkspaceStore();
  const { minimized, savedHeights, toggle, ensureMinimized } = useMinimizeStore();
  const { date } = useClock();
  const canvasRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(1200);

  const activeWs = WORKSPACES.find((w) => w.id === activeId)!;
  const baseLayout = activeWs.layout ?? layout;
  const visibleLayout = activeWs.visibleWidgets
    ? baseLayout.filter((item) => activeWs.visibleWidgets!.includes(item.i))
    : baseLayout;

  // Apply workspace default minimized on switch
  useEffect(() => {
    if (activeWs.defaultMinimized?.length) {
      const heights = Object.fromEntries(
        activeWs.defaultMinimized.map((id) => {
          const item = baseLayout.find((i) => i.i === id);
          return [id, item?.h ?? 4];
        })
      );
      ensureMinimized(activeWs.defaultMinimized, heights);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  // displayLayout: h=1 for minimized widgets
  const displayLayout = useMemo(
    () => visibleLayout.map((item) =>
      minimized.includes(item.i) ? { ...item, h: 1 } : item
    ),
    [visibleLayout, minimized]
  );

  useEffect(() => {
    if (!canvasRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    ro.observe(canvasRef.current);
    setWidth(canvasRef.current.getBoundingClientRect().width - 48);
    return () => ro.disconnect();
  }, []);

  const handleLayoutChange = (l: unknown) => {
    if (!activeWs.layout) {
      // Restore real heights for minimized items before saving
      const updated = (l as WidgetLayout[]).map((item) => {
        if (minimized.includes(item.i) && savedHeights[item.i]) {
          return { ...item, h: savedHeights[item.i] };
        }
        return item;
      });
      setLayout(updated);
    }
  };

  const gridItems = useMemo(
    () =>
      displayLayout.map((item: WidgetLayout) => {
        const isMin = minimized.includes(item.i);
        // currentH is the real height (from baseLayout, not displayLayout)
        const realH = visibleLayout.find((v) => v.i === item.i)?.h ?? item.h;
        return (
          <div key={item.i}>
            {/* Clone widget content with minimize props injected via wrapper */}
            <MinimizeWrapper
              id={item.i}
              isMinimized={isMin}
              onToggle={() => toggle(item.i, isMin ? (savedHeights[item.i] ?? realH) : realH)}
            >
              {WIDGETS[item.i]}
            </MinimizeWrapper>
          </div>
        );
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeId, minimized.join(","), displayLayout.map((i) => i.i).join(",")]
  );

  return (
    <main ref={canvasRef} className={styles.canvas}>
      <div className={styles.header}>
        <div className={styles.canvasTitle}>// {activeWs.name.toUpperCase()}</div>
        <div className={styles.dateDisplay}>{date}</div>
      </div>
      <div className={styles.gridWrapper}>
        <GridLayout
          layout={displayLayout}
          width={width}
          gridConfig={{
            cols: 12,
            rowHeight: 40,
            margin: [10, 10],
            containerPadding: [0, 0],
          }}
          dragConfig={{ enabled: true, handle: ".drag-handle" }}
          resizeConfig={{ enabled: true }}
          compactor={verticalCompactor}
          onLayoutChange={handleLayoutChange}
        >
          {gridItems}
        </GridLayout>
      </div>
    </main>
  );
}

// Context bridge: passes minimize props down to any Card-based widget
import React from "react";

export const MinimizeContext = React.createContext<{
  isMinimized: boolean;
  onToggleMinimize: () => void;
} | null>(null);

function MinimizeWrapper({
  id,
  isMinimized,
  onToggle,
  children,
}: {
  id: string;
  isMinimized: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  void id;
  return (
    <MinimizeContext.Provider value={{ isMinimized, onToggleMinimize: onToggle }}>
      {children}
    </MinimizeContext.Provider>
  );
}
