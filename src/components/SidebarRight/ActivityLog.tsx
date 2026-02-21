import React from 'react';
import { useLogsStore } from '../../store/logsSlice';

export default function ActivityLog() {
  const { logs } = useLogsStore();

  return (
    <ul className="space-y-2 text-sm max-h-96 overflow-y-auto min-h-[100px]">
      {logs.map((log) => (
        <li key={log.id} className="p-2 bg-gray-100 dark:bg-gray-800 rounded">
          <span className="text-gray-500 dark:text-gray-400 text-xs">
            [{log.timestamp.toLocaleTimeString()}]
          </span>{' '}
          {log.message}
        </li>
      ))}
    </ul>
  );
}