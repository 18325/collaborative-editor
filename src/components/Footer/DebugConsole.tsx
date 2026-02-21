import React from 'react';
import { useDocumentStore } from '../../store/documentSlice';
import { useNetworkStore } from '../../store/networkSlice';

export default function DebugConsole() {
  const { content, history } = useDocumentStore();
  const { latency, status, averageLatency, lastPacketLossTime } = useNetworkStore();

  // Calculate document statistics
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const lineCount = content ? content.split('\n').length : 1;
  const charCountWithSpaces = content.length;
  const charCountWithoutSpaces = content.replace(/\s/g, '').length;

  // Calculate history statistics
  const historyPosition = history.indexOf(content);
  const canUndo = historyPosition > 0;
  const canRedo = historyPosition < history.length - 1;

  // Calculate time since last packet loss
  const timeSinceLastPacketLoss = lastPacketLossTime 
    ? Math.floor((Date.now() - lastPacketLossTime.getTime()) / 1000) 
    : null;

  return (
    <div className="text-xs text-gray-600 dark:text-gray-400">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1 sm:gap-2">
        <div className="truncate" title={`Taille du document: ${charCountWithSpaces} caractères`}>
          <span className="hidden sm:inline">Taille:</span>
          <span className="sm:hidden">T:</span> {charCountWithSpaces}
        </div>
        <div className="truncate" title={`Mots: ${wordCount}`}>
          <span className="hidden sm:inline">Mots:</span>
          <span className="sm:hidden">M:</span> {wordCount}
        </div>
        <div className="truncate" title={`Lignes: ${lineCount}`}>
          <span className="hidden sm:inline">Lignes:</span>
          <span className="sm:hidden">L:</span> {lineCount}
        </div>
        <div className="truncate" title={`Mode sync: ${status}`}>
          <span className="hidden sm:inline">Sync:</span>
          <span className="sm:hidden">S:</span> {status === 'connected' ? 'Connecté' : status === 'syncing' ? 'Sync' : 'Déco'}
        </div>
        <div className="truncate" title={`Latence instantanée: ${latency} ms`}>
          <span className="hidden sm:inline">Latence:</span>
          <span className="sm:hidden">L:</span> {latency}ms
        </div>
        <div className="truncate" title={`Latence moyenne: ${averageLatency.toFixed(0)} ms`}>
          <span className="hidden sm:inline">Moy:</span>
          <span className="sm:hidden">M:</span> {averageLatency.toFixed(0)}ms
        </div>
        <div className="truncate" title={`Historique: Annulable=${canUndo ? 'Oui' : 'Non'}, Répétable=${canRedo ? 'Oui' : 'Non'}`}>
          <span className="hidden sm:inline">Hist:</span>
          <span className="sm:hidden">H:</span> {canUndo ? '✓' : '✗'}/{canRedo ? '✓' : '✗'}
        </div>
      </div>
      {timeSinceLastPacketLoss !== null && (
        <div className="text-xs text-gray-500 dark:text-gray-500 mt-1 text-right">
          Dernière perte de paquet: il y a {timeSinceLastPacketLoss}s
        </div>
      )}
    </div>
  );
}