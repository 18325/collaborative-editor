import React, { useEffect } from 'react';
import Header from './components/Header/Header';
import SidebarLeft from './components/SidebarLeft/SidebarLeft';
import Editor from './components/Editor/Editor';
import SidebarRight from './components/SidebarRight/SidebarRight';
import Footer from './components/Footer/Footer';
import { useUsersStore } from './store/usersSlice';
import { useNetworkStore } from './store/networkSlice';

export default function App() {
  const simulateTyping = useUsersStore((state) => state.simulateTyping);
  const simulateLatency = useNetworkStore((state) => state.simulateLatency);

  useEffect(() => {
    // Simulation de frappe toutes les 3 secondes
    const typingInterval = setInterval(() => {
      simulateTyping();
    }, 3000);

    // Simulation de latence toutes les 5 secondes
    const latencyInterval = setInterval(() => {
      simulateLatency();
    }, 5000);

    return () => {
      clearInterval(typingInterval);
      clearInterval(latencyInterval);
    };
  }, [simulateTyping, simulateLatency]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
        <SidebarLeft />
        <Editor />
        <SidebarRight />
      </div>
      <Footer />
    </div>
  );
}