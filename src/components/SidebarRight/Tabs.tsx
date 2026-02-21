import React, { useState } from 'react';
import ActivityLog from './ActivityLog';
import Chat from './Chat';

export default function Tabs() {
  const [activeTab, setActiveTab] = useState<'log' | 'chat'>('log');

  return (
    <div>
      <div className="flex space-x-2 mb-2">
        <button
          onClick={() => setActiveTab('log')}
          className={`px-3 py-1 rounded ${
            activeTab === 'log' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          Journal
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`px-3 py-1 rounded ${
            activeTab === 'chat' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          Chat
        </button>
      </div>

      {activeTab === 'log' ? <ActivityLog /> : <Chat />}
    </div>
  );
}