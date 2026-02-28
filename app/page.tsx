"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Sidebar } from "@/app/components/Sidebar/Sidebar";
import { FocusMode } from "@/app/components/widgets/FocusMode";
import { useWorkspaceStore } from "@/app/store/useWorkspaceStore";
import styles from "./page.module.css";

const WidgetGrid = dynamic(
  () => import("@/app/components/Grid/WidgetGrid").then((m) => ({ default: m.WidgetGrid })),
  { ssr: false }
);

export default function Home() {
  const [focusMode, setFocusMode] = useState(false);
  const { sidebarHidden, toggleSidebar } = useWorkspaceStore();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "f" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (e.target as HTMLElement).tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        setFocusMode((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className={styles.app}>
      <Sidebar />

      {/* Tab flutuante que aparece quando a sidebar está escondida */}
      {sidebarHidden && (
        <button className={styles.sidebarTab} onClick={toggleSidebar} title="Abrir sidebar">
          ›
        </button>
      )}

      <WidgetGrid />
      {focusMode && <FocusMode onClose={() => setFocusMode(false)} />}
    </div>
  );
}
