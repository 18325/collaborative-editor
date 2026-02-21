import React, { useState } from 'react';
import { useUsersStore } from '../../store/usersSlice';
import { useDocumentStore } from '../../store/documentSlice';

export default function CursorsOverlay() {
  const { users } = useUsersStore();
  const { content } = useDocumentStore();
  const [lineHeight] = useState(20); // Approximate line height in pixels

  // Filter out users who don't have a cursor position or are not showing cursor
  const activeUsers = users.filter(user => user.cursorPosition !== undefined && user.cursorPosition >= 0);

  // Calculate position based on text content and cursor position
  const getCaretCoordinates = (position: number) => {
    // Ensure position doesn't exceed content length
    const safePosition = Math.min(position, content.length);
    
    // Split text at cursor position
    const textBefore = content.substring(0, safePosition);
    const linesBefore = textBefore.split('\n');
    const currentLineIndex = linesBefore.length - 1;
    const currentColumn = linesBefore[currentLineIndex]?.length || 0;

    // Calculate approximate pixel coordinates
    const x = currentColumn * 8; // Approximate character width
    const y = currentLineIndex * lineHeight; // Approximate line height

    return { x, y };
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {activeUsers.map((user) => {
        const { x, y } = getCaretCoordinates(user.cursorPosition);
        
        return (
          <div
            key={user.id}
            className="absolute w-0.5 h-6 border-l-2 border-dashed z-20"
            style={{
              left: `${x}px`,
              top: `${y + 24}px`, // Adjusted offset from top
              borderColor: user.avatarColor,
            }}
          >
            {/* Label with user name */}
            <div
              className="absolute -top-6 left-0 text-xs px-1 rounded whitespace-nowrap transform -translate-x-1/2"
              style={{ backgroundColor: user.avatarColor, color: 'white' }}
            >
              {user.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}