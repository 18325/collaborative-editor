import React from 'react';
import { useNetworkStore } from '../../store/networkSlice';

export default function ConnectionStatus() {
  const { status } = useNetworkStore();

  // Convert status to French
  const frenchStatus = status === 'connected' 
    ? 'Connecté' 
    : status === 'syncing' 
      ? 'Synchronisation' 
      : 'Déconnecté';

  return (
    <span
      className={`px-2 py-1 rounded text-sm ${
        status === 'connected'
          ? 'bg-green-500 text-white'
          : status === 'syncing'
          ? 'bg-yellow-500 text-black'
          : 'bg-red-500 text-white'
      }`}
    >
      {frenchStatus}
    </span>
  );
}