"use client";
import { useHabitStore } from "@/app/store/useHabitStore";
import { Card, cardStyles } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

export function HabitsWidget() {
  const { habits, toggle, add, getDoneToday } = useHabitStore();
  const doneToday = getDoneToday();

  const handleAdd = () => {
    const name = prompt("// habit name:");
    if (name?.trim()) add(name.trim());
  };

  const pct = habits.length > 0 ? Math.round((doneToday.length / habits.length) * 100) : 0;

  return (
    <Card
      label="Habits"
      actions={<button className={cardStyles.btn} onClick={handleAdd}>+ ADD</button>}
    >
      <div className={styles.habitList}>
        {habits.map((h) => {
          const done = doneToday.includes(h.id);
          return (
            <div
              key={h.id}
              className={`${styles.habitItem} ${done ? styles.habitDone : ""}`}
              onClick={() => toggle(h.id)}
            >
              <div className={styles.habitLeft}>
                <div className={styles.habitCheck} />
                <div className={styles.habitName}>{h.name}</div>
              </div>
              <div className={`${styles.habitStreak} ${h.streak >= 7 ? styles.habitHot : ""}`}>
                {h.streak}d 🔥
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.habitsSummary}>
        <span>{doneToday.length}/{habits.length}</span>
        <div className={styles.habitsBar}>
          <div className={styles.habitsBarFill} style={{ width: `${pct}%` }} />
        </div>
        <span>{pct}%</span>
      </div>
    </Card>
  );
}
