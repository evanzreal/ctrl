"use client";
import { useMemo, useRef, useState, useEffect } from "react";
import { GridLayout, verticalCompactor } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { useLayoutStore, type WidgetLayout } from "@/app/store/useLayoutStore";
import { useWorkspaceStore, WORKSPACES } from "@/app/store/useWorkspaceStore";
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
  const { date } = useClock();
  const canvasRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(1200);

  const activeWs = WORKSPACES.find((w) => w.id === activeId)!;
  // Workspace with fixed layout uses its own; otherwise use user's saved layout
  const activeLayout = activeWs.layout ?? layout;
  // Filter to only visible widgets for this workspace
  const visibleLayout = activeWs.visibleWidgets
    ? activeLayout.filter((item) => activeWs.visibleWidgets!.includes(item.i))
    : activeLayout;

  useEffect(() => {
    if (!canvasRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    ro.observe(canvasRef.current);
    setWidth(canvasRef.current.getBoundingClientRect().width - 48);
    return () => ro.disconnect();
  }, []);

  const gridItems = useMemo(
    () =>
      visibleLayout.map((item: WidgetLayout) => (
        <div key={item.i}>
          {WIDGETS[item.i]}
        </div>
      )),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeId, visibleLayout.map((i) => i.i).join(",")]
  );

  const handleLayoutChange = (l: unknown) => {
    // Only persist layout changes for workspaces that use the user's saved layout
    if (!activeWs.layout) {
      setLayout(l as WidgetLayout[]);
    }
  };

  return (
    <main ref={canvasRef} className={styles.canvas}>
      <div className={styles.header}>
        <div className={styles.canvasTitle}>// {activeWs.name.toUpperCase()}</div>
        <div className={styles.dateDisplay}>{date}</div>
      </div>
      <div className={styles.gridWrapper}>
        <GridLayout
          layout={visibleLayout}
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
