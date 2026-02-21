import React from 'react';
import { useUsersStore } from '../../store/usersSlice';

interface UserListProps {
  users: {
    id: string;
    name: string;
    avatarColor: string;
    isTyping: boolean;
    operationsCount: number;
    cursorPosition: number;
  }[];
}

export default function UserList({ users }: UserListProps) {
  return (
    <ul className="space-y-2">
      {users.map((user) => (
        <li key={user.id} className="flex items-center space-x-3">
          {/* Avatar avec initiales */}
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span className="flex-1">{user.name}</span>
          {/* Statut d'écriture */}
          {user.isTyping && (
            <span className="text-xs text-green-500">✍️ en train d'écrire</span>
          )}
          {/* Compteur d'opérations */}
          <span className="text-xs text-gray-500">
            {user.operationsCount} ops
          </span>
        </li>
      ))}
    </ul>
  );
}