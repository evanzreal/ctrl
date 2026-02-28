"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Priority = "high" | "mid" | "low";

export interface Task {
  id: string;
  text: string;
  prio: Priority;
  done: boolean;
  created: number;
}

interface TaskState {
  tasks: Task[];
  add: (text: string, prio: Priority) => void;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clearDone: () => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      add: (text, prio) =>
        set((s) => ({
          tasks: [...s.tasks, { id: Date.now().toString(), text, prio, done: false, created: Date.now() }],
        })),
      toggle: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),
      remove: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
      clearDone: () => set((s) => ({ tasks: s.tasks.filter((t) => !t.done) })),
    }),
    { name: "ctrl_tasks" }
  )
);
