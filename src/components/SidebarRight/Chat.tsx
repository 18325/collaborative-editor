import React, { useState } from 'react';
import { useChatStore } from '../../store/chatSlice';

export default function Chat() {
  const { messages, sendMessage } = useChatStore();
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim()) {
      sendMessage('You', inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto mb-2">
        <ul className="space-y-2 text-sm">
          {messages.map((msg) => (
            <li key={msg.id} className="p-2 bg-gray-100 dark:bg-gray-800 rounded">
              <div className="font-semibold">{msg.user}:</div>
              <div>{msg.text}</div>
              <div className="text-xs text-gray-500">
                {msg.timestamp.toLocaleTimeString()}
              </div>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="flex flex-col space-y-2">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Écrire un message..."
          className="w-full p-2 border rounded resize-none text-sm min-h-[80px]"
          rows={3}
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 self-end"
        >
          Envoyer
        </button>
      </div>
    </div>
  );
}