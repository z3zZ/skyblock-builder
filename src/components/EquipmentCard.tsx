import React, { useState } from 'react';
import { Star, ChevronRight, Info, Shield } from 'lucide-react';
import type { Equipment } from '../types';

interface EquipmentCardProps {
  item: Equipment;
}

const RARITY_COLORS = {
  common: 'text-gray-400',
  uncommon: 'text-green-400',
  rare: 'text-blue-400',
  epic: 'text-purple-400',
  legendary: 'text-yellow-400',
  mythic: 'text-pink-400',
};

export function EquipmentCard({ item }: EquipmentCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-4 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-3 h-3 text-purple-400" />
            <span className={`${RARITY_COLORS[item.rarity]} capitalize text-sm`}>
              {item.rarity}
            </span>
            {item.stars > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-yellow-400 text-xs">{item.stars}</span>
              </div>
            )}
          </div>
          <div className="text-white text-sm mb-1">{item.name}</div>
          {item.reforge && (
            <div className="text-purple-400 text-xs">{item.reforge} Reforge</div>
          )}
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-gray-500 hover:text-gray-400"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      {showDetails && (
        <div className="pt-3 border-t border-gray-800 space-y-1">
          {item.stats.health && (
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Health</span>
              <span className="text-red-400">+{item.stats.health}</span>
            </div>
          )}
          {item.stats.defense && (
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Defence</span>
              <span className="text-green-400">+{item.stats.defense}</span>
            </div>
          )}
          {item.stats.strength && (
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Strength</span>
              <span className="text-orange-400">+{item.stats.strength}</span>
            </div>
          )}
          {item.stats.critDamage && (
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Crit Damage</span>
              <span className="text-yellow-400">+{item.stats.critDamage}%</span>
            </div>
          )}
          {item.stats.critChance && (
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Crit Chance</span>
              <span className="text-blue-400">+{item.stats.critChance}%</span>
            </div>
          )}
        </div>
      )}

      {item.upgradeProgress && (
        <div className="mt-3 pt-3 border-t border-gray-800">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Upgrade Progress</span>
            <span>{item.upgradeProgress.current} / {item.upgradeProgress.max}</span>
          </div>
          <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all"
              style={{ width: `${(item.upgradeProgress.current / item.upgradeProgress.max) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}