import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { PlayerLookup } from './components/PlayerLookup';
import { PlayerProfile } from './components/PlayerProfile';
import { ManualBuilder } from './components/ManualBuilder';
import type { PlayerData } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'lookup' | 'profile' | 'builder'>('lookup');
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);

  const handlePlayerFound = (data: PlayerData) => {
    setPlayerData(data);
    setCurrentView('profile');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-gray-800 bg-[#111] px-6 py-4">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <div className="flex items-center gap-4">
            <h1 className="text-white">Skyblock Combat Optimizer</h1>
          </div>
          <button
            onClick={() => setCurrentView('lookup')}
            className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors text-sm"
          >
            Search Player
          </button>
        </div>
      </header>

      <div className="flex max-w-[1600px] mx-auto">
        <Sidebar 
          currentView={currentView}
          setCurrentView={setCurrentView}
          playerData={playerData}
        />
        
        <main className="flex-1 p-6">
          {currentView === 'lookup' && (
            <PlayerLookup onPlayerFound={handlePlayerFound} />
          )}
          {currentView === 'profile' && playerData && (
            <PlayerProfile playerData={playerData} />
          )}
          {currentView === 'builder' && (
            <ManualBuilder initialData={playerData} />
          )}
        </main>
      </div>
    </div>
  );
}
