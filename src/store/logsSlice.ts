import { create } from 'zustand';

interface Log {
  id: string;
  message: string;
  timestamp: Date;
}

interface LogsState {
  logs: Log[];
  addLog: (message: string) => void;
}

export const useLogsStore = create<LogsState>((set) => ({
  logs: [],
  addLog: (message) =>
    set((state) => ({
      logs: [...state.logs, { id: crypto.randomUUID(), message, timestamp: new Date() }],
    })),
}));