"use client";
import { useEffect } from "react";
import { PomodoroWidget } from "./PomodoroWidget";
import { TasksWidget } from "./TasksWidget";
import styles from "./widgets.module.css";

interface FocusModeProps {
  onClose: () => void;
}

export function FocusMode({ onClose }: FocusModeProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={styles.focusOverlay} onClick={onClose}>
      <div className={styles.focusInner} onClick={(e) => e.stopPropagation()}>
        <div className={styles.focusHeader}>
          <span className={styles.focusLabel}>// FOCUS MODE</span>
          <button className={styles.focusClose} onClick={onClose}>ESC</button>
        </div>
        <div className={styles.focusGrid}>
          <div className={styles.focusPomo}><PomodoroWidget /></div>
          <div className={styles.focusTasks}><TasksWidget /></div>
        </div>
      </div>
    </div>
  );
}
