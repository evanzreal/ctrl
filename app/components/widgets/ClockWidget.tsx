"use client";
import { useClock } from "@/app/hooks/useClock";
import { Card } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

export function ClockWidget() {
  const { time, date } = useClock();
  return (
    <Card label="Clock">
      <div className={styles.clockTime}>{time}</div>
      <div className={styles.clockDate}>{date}</div>
    </Card>
  );
}
