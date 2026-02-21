import React, { useRef } from 'react';
import { useDocumentStore } from '../../store/documentSlice';
import { useNetworkStore } from '../../store/networkSlice';
import { useUsersStore } from '../../store/usersSlice';
import LineNumbers from './LineNumbers';
import TextArea from './TextArea';
import CursorsOverlay from './CursorsOverlay';

export default function Editor() {
  const { content, addContent } = useDocumentStore();
  const { latency, status } = useNetworkStore();
  const updateCursor = useUsersStore((state) => state.updateCursor);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    addContent(newValue);
    
    // Update current user's cursor position
    const cursorPos = e.target.selectionStart || 0;
    updateCursor('local', cursorPos);
  };

  // Handle cursor position changes
  const handleSelectionChange = () => {
    if (textareaRef.current) {
      const cursorPos = textareaRef.current.selectionStart || 0;
      updateCursor('local', cursorPos);
    }
  };

  // Calculate cursor position info
  const getCursorPositionInfo = () => {
    if (textareaRef.current) {
      const cursorPos = textareaRef.current.selectionStart || 0;
      const textBeforeCursor = content.substring(0, cursorPos);
      const lines = textBeforeCursor.split('\n');
      const currentLine = lines.length;
      const currentCol = lines[lines.length - 1].length + 1;
      return { line: currentLine, col: currentCol, pos: cursorPos };
    }
    return { line: 1, col: 1, pos: 0 };
  };

  const { line, col, pos } = getCursorPositionInfo();

  return (
    <main className="flex-1 p-4 bg-white dark:bg-gray-800 relative overflow-auto">
      <div className="flex h-full min-h-[300px]">
        {/* Numérotation des lignes */}
        <div className="flex-shrink-0">
          <LineNumbers content={content} />
        </div>
        
        <div className="flex-1 relative">
          {/* Zone de texte monospaced */}
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleChange}
            onMouseUp={handleSelectionChange}
            onSelect={handleSelectionChange}
            className="w-full h-full pl-2 pr-4 pt-4 font-mono text-sm bg-transparent outline-none resize-none"
            spellCheck="false"
          />
          
          {/* Overlay des curseurs */}
          <CursorsOverlay />
        </div>
      </div>
      
      {/* Barre d'état inférieure */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-300">
        <div className="flex space-x-4">
          <span>L:{line} C:{col}</span>
          <span>Caractères: {content.length}</span>
          <span>Mots: {content.trim() ? content.trim().split(/\s+/).length : 0}</span>
        </div>
        <div className="flex space-x-4">
          <span>Latence: {latency}ms</span>
          <span>Status: {status === 'connected' ? 'Connecté' : status === 'syncing' ? 'Sync' : 'Déco'}</span>
        </div>
      </div>
    </main>
  );
}