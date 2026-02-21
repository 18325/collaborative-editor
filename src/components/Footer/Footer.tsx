import React from 'react';
import DebugConsole from './DebugConsole';

export default function Footer() {
  return (
    <footer className="p-2 bg-gray-100 dark:bg-gray-800 border-t">
      <DebugConsole />
    </footer>
  );
}