"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Habit {
  id: string;
  name: string;
  streak: number;
}

const todayKey = () => new Date().toISOString().split("T")[0];

interface HabitState {
  habits: Habit[];
  completedToday: Record<string, string[]>; // date -> habit ids
  add: (name: string) => void;
  remove: (id: string) => void;
  toggle: (id: string) => void;
  getDoneToday: () => string[];
}

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      habits: [
        { id: "1", name: "Wake early", streak: 3 },
        { id: "2", name: "Deep work block", streak: 7 },
        { id: "3", name: "No phone morning", streak: 1 },
        { id: "4", name: "Exercise", streak: 12 },
        { id: "5", name: "Read 30min", streak: 5 },
      ],
      completedToday: {},

      getDoneToday: () => get().completedToday[todayKey()] ?? [],

      add: (name) =>
        set((s) => ({
          habits: [...s.habits, { id: Date.now().toString(), name, streak: 0 }],
        })),

      remove: (id) =>
        set((s) => ({ habits: s.habits.filter((h) => h.id !== id) })),

      toggle: (id) =>
        set((s) => {
          const key = todayKey();
          const done = s.completedToday[key] ?? [];
          const wasDone = done.includes(id);
          const newDone = wasDone ? done.filter((d) => d !== id) : [...done, id];
          const habits = s.habits.map((h) =>
            h.id === id
              ? { ...h, streak: wasDone ? Math.max(0, h.streak - 1) : h.streak + 1 }
              : h
          );
          return {
            habits,
            completedToday: { ...s.completedToday, [key]: newDone },
          };
        }),
    }),
    { name: "ctrl_habits" }
  )
);
