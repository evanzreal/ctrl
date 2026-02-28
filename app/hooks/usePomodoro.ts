"use client";
import { useEffect } from "react";
import { usePomodoroStore } from "@/app/store/usePomodoroStore";

export function usePomodoro() {
  const { running, tick } = usePomodoroStore();

  useEffect(() => {
    if (!running) return;
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [running, tick]);
}
