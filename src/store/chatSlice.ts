// store/chatSlice.ts
import { create } from 'zustand';

interface ChatMessage {
  id: string;
  user: string;
  text: string;
  timestamp: Date;
}

interface ChatState {
  messages: ChatMessage[];
  sendMessage: (user: string, text: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  sendMessage: (user, text) =>
    set((state) => ({
      messages: [
        ...state.messages,
        { id: crypto.randomUUID(), user, text, timestamp: new Date() },
      ],
    })),
}));