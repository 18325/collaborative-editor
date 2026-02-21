import React from 'react';
import { useUsersStore } from '../../store/usersSlice';
import UserList from './UserList';

export default function SidebarLeft() {
  const { users } = useUsersStore();

  return (
    <aside className="w-full md:w-64 bg-gray-50 dark:bg-gray-900 border-r p-4 overflow-y-auto max-h-40 md:max-h-none md:h-auto">
      <h2 className="text-md font-semibold mb-4">Utilisateurs actifs</h2>
      <UserList users={users} />
    </aside>
  );
}