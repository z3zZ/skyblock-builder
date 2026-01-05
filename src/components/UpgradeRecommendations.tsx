import React from 'react';
import { AlertCircle, TrendingDown, AlertTriangle, Lightbulb } from 'lucide-react';
import { getUpgradeRecommendations } from '../utils/damageCalculations';
import type { PlayerData } from '../types';

interface UpgradeRecommendationsProps {
  playerData: PlayerData;
  dungeonFloor?: number;
}

export function UpgradeRecommendations({ playerData, dungeonFloor = 1 }: UpgradeRecommendationsProps) {
  const stats = {
    health: playerData.stats.health,
    defense: playerData.stats.defense,
    strength: playerData.stats.strength,
    critChance: playerData.stats.critChance,
    critDamage: playerData.stats.critDamage,
    attackSpeed: playerData.stats.attackSpeed,
    weaponDamage: playerData.equipment.weapon?.stats.damage || 100,
  };

  const recommendations = getUpgradeRecommendations(stats, dungeonFloor);

  if (recommendations.length === 0) {
    return (
      <div className="bg-[#1a1a1a] border border-green-800 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <div className="text-green-400 text-2xl">✓</div>
          <div>
            <h3 className="text-white font-semibold mb-1">Excellent Build!</h3>
            <p className="text-green-400 text-sm">Your stats are well-balanced for Floor {dungeonFloor}.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6">
      <h3 className="text-white mb-4 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-yellow-400" />
        Upgrade Recommendations
      </h3>

      <div className="space-y-3">
        {recommendations.map((rec, idx) => {
          const isPriority1 = rec.priority === 1;
          const borderColor = isPriority1 ? 'border-red-800' : 'border-yellow-800';
          const bgColor = isPriority1 ? 'bg-red-900/10' : 'bg-yellow-900/10';
          const iconColor = isPriority1 ? 'text-red-400' : 'text-yellow-400';
          const Icon = isPriority1 ? AlertTriangle : AlertCircle;

          return (
            <div key={idx} className={`${bgColor} border ${borderColor} rounded-lg p-4`}>
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-semibold">{rec.stat}</h4>
                    <div className="flex items-center gap-2 text-sm">
                      <span className={`${iconColor}`}>{rec.current}</span>
                      <TrendingDown className="w-4 h-4 text-gray-500" />
                      <span className="text-green-400">{rec.recommended}</span>
                    </div>
                  </div>

                  <p className={`text-sm ${isPriority1 ? 'text-red-300' : 'text-yellow-300'} mb-2`}>
                    {rec.reason}
                  </p>

                  {/* Progress bar */}
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${isPriority1 ? 'bg-red-500' : 'bg-yellow-500'}`}
                      style={{
                        width: `${Math.min((rec.current / rec.recommended) * 100, 100)}%`,
                      }}
                    />
                  </div>

                  <div className="text-xs text-gray-400 mt-2">
                    Need +{rec.recommended - rec.current} more {rec.stat.toLowerCase()}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-blue-900/10 border border-blue-800 rounded text-blue-300 text-sm">
        <p className="font-semibold mb-1">💡 Tip:</p>
        <p>
          Focus on priority 1 recommendations first. They're critical for your survival on this floor.
        </p>
      </div>
    </div>
  );
}
