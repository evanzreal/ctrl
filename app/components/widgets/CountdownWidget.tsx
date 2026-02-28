"use client";
import { useState, useEffect } from "react";
import { useCountdownStore } from "@/app/store/useCountdownStore";
import { Card, cardStyles } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

function diff(target: string) {
  const now = Date.now();
  const end = new Date(target).getTime();
  const ms = Math.max(0, end - now);
  const total = Math.floor(ms / 1000);
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return { d, h, m, s, done: ms === 0 };
}

export function CountdownWidget() {
  const { label, targetDate, setTarget, clear } = useCountdownStore();
  const [editing, setEditing] = useState(!targetDate);
  const [newLabel, setNewLabel] = useState(label);
  const [newDate, setNewDate] = useState(targetDate);
  const [tick, setTick] = useState(() => (targetDate ? diff(targetDate) : null));

  useEffect(() => {
    if (!targetDate) return;
    const id = setInterval(() => setTick(diff(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const handleSave = () => {
    if (!newDate) return;
    setTarget(newLabel, newDate);
    setTick(diff(newDate));
    setEditing(false);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <Card
      label="Countdown"
      actions={
        targetDate
          ? <button className={cardStyles.btn} onClick={() => { clear(); setEditing(true); }}>EDIT</button>
          : undefined
      }
    >
      {editing || !targetDate ? (
        <div className={styles.cdForm}>
          <input
            className={styles.taskInput}
            placeholder="// event name"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            autoFocus
          />
          <input
            type="datetime-local"
            className={styles.taskInput}
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            style={{ marginTop: 4 }}
          />
          <button className={styles.qlSaveBtn} onClick={handleSave} style={{ marginTop: 6 }}>SET</button>
        </div>
      ) : (
        <div className={styles.cdDisplay}>
          {label && <div className={styles.cdLabel}>{label}</div>}
          {tick && !tick.done ? (
            <div className={styles.cdTime}>
              <span className={styles.cdUnit}>{pad(tick.d)}<small>d</small></span>
              <span className={styles.cdSep}>:</span>
              <span className={styles.cdUnit}>{pad(tick.h)}<small>h</small></span>
              <span className={styles.cdSep}>:</span>
              <span className={styles.cdUnit}>{pad(tick.m)}<small>m</small></span>
              <span className={styles.cdSep}>:</span>
              <span className={styles.cdUnit}>{pad(tick.s)}<small>s</small></span>
            </div>
          ) : (
            <div className={styles.cdDone}>// TIME&apos;S UP</div>
          )}
        </div>
      )}
    </Card>
  );
}
