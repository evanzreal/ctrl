"use client";
import { useEffect } from "react";
import { usePomodoroStore, FOCUS_SECS, BREAK_SECS } from "@/app/store/usePomodoroStore";
import { usePomodoro } from "@/app/hooks/usePomodoro";
import { Card, cardStyles } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

export function PomodoroWidget() {
  usePomodoro();
  const { seconds, isBreak, running, cycles, toggle, skip, reset } = usePomodoroStore();

  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  const total = isBreak ? BREAK_SECS : FOCUS_SECS;
  const pct = (seconds / total) * 100;

  return (
    <Card
      label="Pomodoro"
      accentCard
      actions={<button className={cardStyles.btn} onClick={reset}>RESET</button>}
    >
      <div className={styles.pomodoroInner}>
        <div className={`${styles.pomoTime} ${isBreak ? styles.pomoBreak : ""}`}>
          {m}:{s}
        </div>
        <div className={styles.pomoLabel}>{isBreak ? "SHORT BREAK" : "FOCUS SESSION"}</div>

        <div className={styles.pomoProgressWrap}>
          <div
            className={styles.pomoProgressBar}
            style={{ width: `${pct}%`, background: isBreak ? "var(--amber)" : "var(--accent)" }}
          />
        </div>

        <div className={styles.pomoCycles}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`${styles.pomoCycleDot} ${i < cycles ? styles.pomoCycleDone : ""}`} />
          ))}
        </div>

        <div className={styles.pomoControls}>
          <button className={styles.pomoBtn} onClick={skip}>SKIP</button>
          <button className={`${styles.pomoBtn} ${styles.pomoBtnPrimary}`} onClick={toggle}>
            {running ? "PAUSE" : "START"}
          </button>
        </div>
      </div>
    </Card>
  );
}
