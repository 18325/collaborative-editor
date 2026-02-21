import { create } from 'zustand';

interface DocumentState {
  content: string;
  title: string;
  history: string[];
  pointer: number; // position dans l'historique
  canUndo: boolean;
  canRedo: boolean;
  addContent: (text: string) => void;
  updateTitle: (title: string) => void;
  undo: () => void;
  redo: () => void;
}

export const useDocumentStore = create<DocumentState>((set, get) => ({
  content: '',
  title: 'Document collaboratif',
  history: [''],
  pointer: 0,
  canUndo: false,
  canRedo: false,

  addContent: (text) =>
    set((state) => {
      const newHistory = [...state.history.slice(0, state.pointer + 1), text];
      const newPointer = newHistory.length - 1;
      return {
        content: text,
        history: newHistory,
        pointer: newPointer,
        canUndo: newPointer > 0,
        canRedo: false,
      };
    }),

  updateTitle: (title) =>
    set(() => ({
      title,
    })),

  undo: () =>
    set((state) => {
      const newPointer = Math.max(0, state.pointer - 1);
      return {
        content: state.history[newPointer],
        pointer: newPointer,
        canUndo: newPointer > 0,
        canRedo: true,
      };
    }),

  redo: () =>
    set((state) => {
      const newPointer = Math.min(state.history.length - 1, state.pointer + 1);
      return {
        content: state.history[newPointer],
        pointer: newPointer,
        canUndo: newPointer > 0,
        canRedo: newPointer < state.history.length - 1,
      };
    }),
}));