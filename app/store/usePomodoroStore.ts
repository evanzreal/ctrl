"use client";
import { create } from "zustand";

const FOCUS_SECS = 25 * 60;
const BREAK_SECS = 5 * 60;

interface PomodoroState {
  seconds: number;
  isBreak: boolean;
  running: boolean;
  cycles: number;
  toggle: () => void;
  skip: () => void;
  reset: () => void;
  tick: () => void;
}

export const usePomodoroStore = create<PomodoroState>()((set, get) => ({
  seconds: FOCUS_SECS,
  isBreak: false,
  running: false,
  cycles: 0,

  toggle: () => set((s) => ({ running: !s.running })),

  skip: () =>
    set((s) => {
      if (!s.isBreak) {
        return { running: false, isBreak: true, seconds: BREAK_SECS, cycles: Math.min(4, s.cycles + 1) };
      }
      return { running: false, isBreak: false, seconds: FOCUS_SECS, cycles: s.cycles >= 4 ? 0 : s.cycles };
    }),

  reset: () => set({ running: false, seconds: FOCUS_SECS, isBreak: false, cycles: 0 }),

  tick: () => {
    const { seconds, isBreak, cycles } = get();
    if (seconds > 0) {
      set({ seconds: seconds - 1 });
    } else {
      if (!isBreak) {
        set({ running: false, isBreak: true, seconds: BREAK_SECS, cycles: Math.min(4, cycles + 1) });
      } else {
        set({ running: false, isBreak: false, seconds: FOCUS_SECS, cycles: cycles >= 4 ? 0 : cycles });
      }
    }
  },
}));

export { FOCUS_SECS, BREAK_SECS };
