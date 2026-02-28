"use client";
import { useState, useEffect } from "react";

const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function format(d: Date) {
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  const date = `${DAYS[d.getDay()]} ${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  return { time: `${hh}:${mm}:${ss}`, date };
}

export function useClock() {
  const [tick, setTick] = useState(() => format(new Date()));

  useEffect(() => {
    const id = setInterval(() => setTick(format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return tick;
}
