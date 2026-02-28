"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface NotesState {
  content: string;
  setContent: (v: string) => void;
  clear: () => void;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      content: "",
      setContent: (content) => set({ content }),
      clear: () => set({ content: "" }),
    }),
    { name: "ctrl_notes" }
  )
);
