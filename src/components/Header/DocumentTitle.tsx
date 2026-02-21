import React, { useState } from 'react';
import { useDocumentStore } from '../../store/documentSlice';

export default function DocumentTitle() {
  const { title, updateTitle } = useDocumentStore();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(title);

  const handleTitleEdit = () => {
    setIsEditingTitle(true);
    setTempTitle(title);
  };

  const handleTitleSave = () => {
    updateTitle(tempTitle);
    setIsEditingTitle(false);
  };

  const handleTitleCancel = () => {
    setTempTitle(title);
    setIsEditingTitle(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleTitleSave();
    } else if (e.key === 'Escape') {
      handleTitleCancel();
    }
  };

  return (
    <div className="flex items-center">
      {isEditingTitle ? (
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={tempTitle}
            onChange={(e) => setTempTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleTitleSave}
            className="px-2 py-1 border rounded text-lg font-bold bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            autoFocus
          />
          <button
            onClick={handleTitleSave}
            className="px-2 py-1 bg-green-500 text-white rounded text-sm"
          >
            ✓
          </button>
          <button
            onClick={handleTitleCancel}
            className="px-2 py-1 bg-gray-500 text-white rounded text-sm"
          >
            ✕
          </button>
        </div>
      ) : (
        <h1 
          className="text-lg font-bold cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-2 py-1 rounded"
          onClick={handleTitleEdit}
        >
          {title}
        </h1>
      )}
    </div>
  );
}