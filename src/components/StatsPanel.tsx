import React from 'react';
import { Activity, Heart, Shield, Swords, Target, Zap, TrendingUp } from 'lucide-react';
import { calculateDamageStats } from '../utils/damageCalculations';

interface StatsPanelProps {
  stats: {
    health: number;
    defense: number;
    strength: number;
    critChance: number;
    critDamage: number;
    attackSpeed: number;
    weaponDamage?: number;
    combatLevel?: number;
  };
}

export function StatsPanel({ stats }: StatsPanelProps) {
  const damageStats = calculateDamageStats(stats);

  return (
    <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <Swords className="w-5 h-5" />
        Combat Statistics
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        {/* Effective Health */}
        <div className="bg-[#0d0d0d] rounded-lg p-4 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-pink-400" />
              <span className="text-gray-400 text-sm">Effective HP</span>
            </div>
            <span className="text-pink-400 font-bold">{damageStats.effectiveHealth.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-500">
            {stats.health} HP + {damageStats.damageReduction}% reduction
          </div>
        </div>

        {/* Defense & Reduction */}
        <div className="bg-[#0d0d0d] rounded-lg p-4 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span className="text-gray-400 text-sm">Defense</span>
            </div>
            <span className="text-blue-400 font-bold">{Math.round(stats.defense)}</span>
          </div>
          <div className="text-xs text-gray-500">
            Reduces damage by {damageStats.damageReduction}%
          </div>
        </div>

        {/* Base Damage */}
        <div className="bg-[#0d0d0d] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Swords className="w-4 h-4 text-red-400" />
              <span className="text-gray-400 text-sm">Base DMG</span>
            </div>
            <span className="text-red-400 font-bold">{damageStats.baseDamage.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-500">
            +{Math.round(stats.strength)}str (+{Math.round(stats.strength)}%)
          </div>
        </div>

        {/* Critical Damage */}
        <div className="bg-[#0d0d0d] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-gray-400 text-sm">Crit DMG</span>
            </div>
            <span className="text-yellow-400 font-bold">{damageStats.critDamage.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-500">
            {stats.critChance}% chance
          </div>
        </div>

        {/* Average Damage */}
        <div className="bg-[#0d0d0d] rounded-lg p-4 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <span className="text-gray-400 text-sm">Avg Damage</span>
            </div>
            <span className="text-purple-400 font-bold">{damageStats.averageDamage.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-500">
            Per hit (accounting for crit chance)
          </div>
        </div>

        {/* DPS */}
        <div className="bg-[#0d0d0d] rounded-lg p-4 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-cyan-400" />
              <span className="text-gray-400 text-sm">DPS</span>
            </div>
            <span className="text-cyan-400 font-bold">{damageStats.dps.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-500">
            {stats.attackSpeed.toFixed(2)} attacks/sec
          </div>
        </div>

        {/* Combat Bonus */}
        {stats.combatLevel && stats.combatLevel > 0 && (
          <div className="bg-[#0d0d0d] rounded-lg p-4 col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-gray-400 text-sm">Combat Bonus</span>
              </div>
              <span className="text-green-400 font-bold">+{damageStats.combatLevelBonus}%</span>
            </div>
            <div className="text-xs text-gray-500">
              Level {stats.combatLevel}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}