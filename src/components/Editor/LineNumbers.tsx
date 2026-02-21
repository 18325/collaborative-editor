import React from 'react';

interface LineNumbersProps {
  content: string;
}

export default function LineNumbers({ content }: LineNumbersProps) {
  const lines = content.split('\n');
  const lineNumbers = Array.from({ length: lines.length || 1 }, (_, i) => i + 1);

  return (
    <div className="w-10 bg-gray-100 dark:bg-gray-700 text-xs text-right pr-1 pt-4 font-mono z-10 border-r">
      {lineNumbers.map((num) => (
        <div key={num} className="h-5 leading-5">
          {num}
        </div>
      ))}
    </div>
  );
}