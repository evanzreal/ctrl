"use client";
import { useState } from "react";
import { useTaskStore, type Priority } from "@/app/store/useTaskStore";
import { Card, cardStyles } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

const PRIO_ORDER: Record<Priority, number> = { high: 0, mid: 1, low: 2 };

function escHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function TasksWidget() {
  const { tasks, add, toggle, remove, clearDone } = useTaskStore();
  const [text, setText] = useState("");
  const [prio, setPrio] = useState<Priority>("mid");

  const handleAdd = () => {
    const t = text.trim();
    if (!t) return;
    add(t, prio);
    setText("");
  };

  const sorted = [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return PRIO_ORDER[a.prio] - PRIO_ORDER[b.prio];
  });

  const done = tasks.filter((t) => t.done).length;

  return (
    <Card
      label="Tasks"
      actions={<button className={cardStyles.btn} onClick={clearDone}>CLEAR DONE</button>}
    >
      <div className={styles.taskInputRow}>
        <input
          className={styles.taskInput}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="// add a new task..."
        />
        <select
          className={styles.prioSelect}
          value={prio}
          onChange={(e) => setPrio(e.target.value as Priority)}
        >
          <option value="low">LOW</option>
          <option value="mid">MID</option>
          <option value="high">HIGH</option>
        </select>
        <button className={styles.taskAddBtn} onClick={handleAdd}>+</button>
      </div>

      <div className={styles.taskList}>
        {sorted.length === 0 ? (
          <div className={styles.emptyTasks}>// no tasks yet</div>
        ) : (
          sorted.map((task) => (
            <div key={task.id} className={`${styles.taskItem} ${task.done ? styles.taskDone : ""}`}>
              <div className={styles.taskCheck} onClick={() => toggle(task.id)} />
              <div
                className={styles.taskText}
                dangerouslySetInnerHTML={{ __html: escHtml(task.text) }}
              />
              <div className={`${styles.taskPrio} ${styles[`prio_${task.prio}`]}`}>
                {task.prio.toUpperCase()}
              </div>
              <button className={styles.taskDel} onClick={() => remove(task.id)}>×</button>
            </div>
          ))
        )}
      </div>

      <div className={styles.taskFooter}>
        <div className={styles.taskCounter}>
          DONE: <span style={{ color: "var(--accent)" }}>{done}</span> / {tasks.length}
        </div>
      </div>
    </Card>
  );
}
