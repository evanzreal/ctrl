"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CountdownState {
  label: string;
  targetDate: string; // ISO date string or ""
  setTarget: (label: string, date: string) => void;
  clear: () => void;
}

export const useCountdownStore = create<CountdownState>()(
  persist(
    (set) => ({
      label: "",
      targetDate: "",
      setTarget: (label, targetDate) => set({ label, targetDate }),
      clear: () => set({ label: "", targetDate: "" }),
    }),
    { name: "ctrl_countdown" }
  )
);
