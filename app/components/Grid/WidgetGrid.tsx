"use client";
import { useMemo, useRef, useState, useEffect } from "react";
import { GridLayout, verticalCompactor } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { useLayoutStore, type WidgetLayout } from "@/app/store/useLayoutStore";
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
  const { date } = useClock();
  const canvasRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    ro.observe(canvasRef.current);
    // getBoundingClientRect includes padding; subtract 24px*2 to get content width
    setWidth(canvasRef.current.getBoundingClientRect().width - 48);
    return () => ro.disconnect();
  }, []);

  const gridItems = useMemo(
    () =>
      layout.map((item: WidgetLayout) => (
        <div key={item.i}>
          {WIDGETS[item.i]}
        </div>
      )),
    [layout]
  );

  return (
    <main ref={canvasRef} className={styles.canvas}>
      <div className={styles.header}>
        <div className={styles.canvasTitle}>// BASE CAMP</div>
        <div className={styles.dateDisplay}>{date}</div>
      </div>
      <div className={styles.gridWrapper}>
        <GridLayout
          layout={layout}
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
          onLayoutChange={(l) => setLayout(l as WidgetLayout[])}
        >
          {gridItems}
        </GridLayout>
      </div>
    </main>
  );
}
