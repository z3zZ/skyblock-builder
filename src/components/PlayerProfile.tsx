import React from 'react';
import { ArrowUp, Star, TrendingUp } from 'lucide-react';
import { EquipmentCard } from './EquipmentCard';
import { StatsPanel } from './StatsPanel';
import { UpgradeRecommendations } from './UpgradeRecommendations';
import type { PlayerData } from '../types';

interface PlayerProfileProps {
  playerData: PlayerData;
}

export function PlayerProfile({ playerData }: PlayerProfileProps) {
  return (
    <div className="space-y-6">
      {/* Player Header */}
      <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg"></div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-sm">VIP</span>
                <h2 className="text-white">{playerData.username}</h2>
              </div>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-gray-400 text-sm">Combat Level: {playerData.skills.combat}</span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-400 text-sm">Catacombs: {playerData.skills.catacombs}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#0d0d0d] rounded-lg p-4">
            <div className="text-gray-400 text-xs mb-1">Health</div>
            <div className="text-red-400">{playerData.stats.health.toLocaleString()}</div>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4">
            <div className="text-gray-400 text-xs mb-1">Defense</div>
            <div className="text-green-400">{playerData.stats.defense.toLocaleString()}</div>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4">
            <div className="text-gray-400 text-xs mb-1">Strength</div>
            <div className="text-orange-400">{playerData.stats.strength.toLocaleString()}</div>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4">
            <div className="text-gray-400 text-xs mb-1">Crit Damage</div>
            <div className="text-yellow-400">{playerData.stats.critDamage}%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Equipment */}
        <div className="col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-white">Current Equipment</h3>
            <button className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              Compare Builds
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {playerData.equipment.armor.map((piece, index) => (
              <EquipmentCard key={index} item={piece} />
            ))}
          </div>

          {playerData.equipment.weapon && (
            <div>
              <h3 className="text-white mb-3">Weapon</h3>
              <EquipmentCard item={playerData.equipment.weapon} />
            </div>
          )}
        </div>

        {/* Stats & Calculations */}
        <div className="col-span-1">
          <StatsPanel stats={playerData.stats} />
        </div>
      </div>

      {/* Upgrade Recommendations */}
      <UpgradeRecommendations playerData={playerData} />
    </div>
  );
}
