import React from 'react';
import { useDocumentStore } from '../../store/documentSlice';

export default function HistoryControls() {
  const { undo, redo, canUndo, canRedo } = useDocumentStore();

  return (
    <div className="space-x-2">
      <button
        onClick={undo}
        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!canUndo}
      >
        Undo
      </button>
      <button
        onClick={redo}
        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!canRedo}
      >
        Redo
      </button>
    </div>
  );
}