import React, { useState } from 'react';
import { User, Wrench, BarChart3, Swords, Home } from 'lucide-react';
import type { PlayerData } from '../types';

interface SidebarProps {
  currentView: 'lookup' | 'profile' | 'builder';
  setCurrentView: (view: 'lookup' | 'profile' | 'builder') => void;
  playerData: PlayerData | null;
}

export function Sidebar({ currentView, setCurrentView, playerData }: SidebarProps) {
  const menuItems = [
    { id: 'lookup' as const, label: 'Home', icon: Home },
    { id: 'profile' as const, label: 'Profile', icon: User, disabled: !playerData },
    { id: 'builder' as const, label: 'Build Tester', icon: Wrench },
  ];

  return (
    <aside className="w-64 border-r border-gray-800 bg-[#0d0d0d] min-h-[calc(100vh-73px)]">
      <div className="p-4">
        <div className="space-y-1">
          <div className="text-gray-500 text-xs uppercase px-3 py-2">Main</div>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => !item.disabled && setCurrentView(item.id)}
              disabled={item.disabled}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                currentView === item.id
                  ? 'bg-gray-800 text-white'
                  : item.disabled
                  ? 'text-gray-600 cursor-not-allowed'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>

        {playerData && (
          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="text-gray-500 text-xs uppercase px-3 py-2 mb-2">Current Player</div>
            <div className="px-3 py-2 bg-gray-800/50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-gradient-to-br from-yellow-500 to-orange-500 rounded"></div>
                <span className="text-sm text-white">{playerData.username}</span>
              </div>
              <div className="text-xs text-gray-400">
                Combat {playerData.skills.combat}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}