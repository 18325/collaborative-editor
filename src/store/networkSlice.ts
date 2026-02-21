import { create } from 'zustand';

interface NetworkState {
  status: 'connected' | 'syncing' | 'disconnected';
  latency: number;
  averageLatency: number;
  packetLossRate: number;
  lastPacketLossTime: Date | null;
  simulateLatency: () => void;
}

export const useNetworkStore = create<NetworkState>((set, get) => ({
  status: 'connected',
  latency: 0,
  averageLatency: 0,
  packetLossRate: 0,
  lastPacketLossTime: null,
  simulateLatency: () => {
    // Simulate random latency between 100ms and 1500ms
    const latency = Math.floor(Math.random() * (1500 - 100 + 1)) + 100;
    // Simulate 1% packet loss
    const packetLoss = Math.random() < 0.01;
    
    // Track packet loss events
    const lastPacketLossTime = packetLoss ? new Date() : get().lastPacketLossTime;
    
    set({ 
      latency, 
      status: packetLoss ? 'disconnected' : 'syncing',
      lastPacketLossTime,
      // Simple average calculation (could be improved with exponential moving average)
      averageLatency: packetLoss ? get().averageLatency : (get().averageLatency + latency) / 2
    });
    
    // Reset status after latency period
    setTimeout(() => {
      set({ status: 'connected' });
    }, latency);
  },
}));