// store/usersSlice.ts
import { create } from 'zustand';
import { useLogsStore } from './logsSlice'; // Import du store des logs

interface User {
  id: string;
  name: string;
  avatarColor: string;
  isTyping: boolean;
  operationsCount: number;
  cursorPosition: number; 
}

interface UsersState {
  users: User[];
  updateUserStatus: (id: string, isTyping: boolean) => void;
  incrementOps: (id: string) => void;
  updateCursor: (id: string, position: number) => void; // nouvelle fonction
  simulateTyping: () => void;
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [
    { id: 'local', name: 'You', avatarColor: '#64FFDA', isTyping: false, operationsCount: 0, cursorPosition: 0 },
    { id: '1', name: 'Alice', avatarColor: 'red', isTyping: false, operationsCount: 0, cursorPosition: 0 },
    { id: '2', name: 'Bob', avatarColor: 'blue', isTyping: false, operationsCount: 0, cursorPosition: 0 },
    { id: '3', name: 'Chris', avatarColor: 'green', isTyping: false, operationsCount: 0, cursorPosition: 0 },
  ],

  updateUserStatus: (id, isTyping) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.id === id ? { ...u, isTyping } : u
      ),
    })),

  incrementOps: (id) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.id === id ? { ...u, operationsCount: u.operationsCount + 1 } : u
      ),
    })),

  updateCursor: (id: string, position: number) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.id === id ? { ...u, cursorPosition: position } : u
      ),
    })),

  // Simulation multi-utilisateurs
  simulateTyping: () => {
    const addLog = useLogsStore.getState().addLog; // on récupère la fonction addLog
    const users = get().users;

    users.forEach((user) => {
      const latency = Math.floor(Math.random() * (1500 - 100 + 1)) + 100;
      const packetLoss = Math.random() < 0.01;

      if (!packetLoss) {
        // Activer statut d'écriture
        set((state) => ({
          users: state.users.map((u) =>
            u.id === user.id ? { ...u, isTyping: true } : u
          ),
        }));

        setTimeout(() => {
          // Déplacer le curseur aléatoirement
          const newPos = Math.floor(Math.random() * 50); // exemple : position entre 0 et 50
          set((state) => ({
            users: state.users.map((u) =>
              u.id === user.id
                ? {
                    ...u,
                    isTyping: false,
                    operationsCount: u.operationsCount + 1,
                    cursorPosition: newPos,
                  }
                : u
            ),
          }));
          
          // Ajout d'un log pour tracer l'action
          addLog(`${user.name} a tapé une opération (latence ${latency}ms)`);
        }, latency);
      } else {
        // Si perte de paquet, on log aussi
        addLog(`⚠️ Paquet perdu pour ${user.name}`);
      }
    });
  },
}));