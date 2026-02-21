import React from 'react';
import Tabs from './Tabs';

export default function SidebarRight() {
  return (
    <aside className="w-full md:w-64 bg-gray-50 dark:bg-gray-900 border-l p-4 overflow-y-auto max-h-64 md:max-h-none md:h-auto">
      <Tabs />
    </aside>
  );
}