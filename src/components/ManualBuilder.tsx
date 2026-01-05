import React, { useState, useEffect } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { ArmorSelector } from './ArmorSelector';
import { WeaponSelector } from './WeaponSelector';
import { StatsPanel } from './StatsPanel';
import { calculateEquipmentStats } from '../utils/damageCalculations';
import type { PlayerData, Equipment } from '../types';

interface ManualBuilderProps {
  initialData: PlayerData | null;
}

export function ManualBuilder({ initialData }: ManualBuilderProps) {
  const [selectedArmor, setSelectedArmor] = useState<{
    helmet: Equipment | null;
    chestplate: Equipment | null;
    leggings: Equipment | null;
    boots: Equipment | null;
  }>({
    helmet: initialData?.equipment.armor.find(a => a.type === 'helmet') || null,
    chestplate: initialData?.equipment.armor.find(a => a.type === 'chestplate') || null,
    leggings: initialData?.equipment.armor.find(a => a.type === 'leggings') || null,
    boots: initialData?.equipment.armor.find(a => a.type === 'boots') || null,
  });

  const [selectedWeapon, setSelectedWeapon] = useState<Equipment | null>(
    initialData?.equipment.weapon || null
  );

  const [totalStats, setTotalStats] = useState({
    health: 100,
    defense: 0,
    strength: 0,
    critChance: 30,
    critDamage: 50,
    attackSpeed: 1,
  });

  useEffect(() => {
    const stats = calculateEquipmentStats({
      armor: Object.values(selectedArmor).filter(Boolean) as Equipment[],
      weapon: selectedWeapon,
    });
    setTotalStats(stats);
  }, [selectedArmor, selectedWeapon]);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-white mb-2">Build Testing</h2>
        <p className="text-gray-400 text-sm">
          Manually select equipment to test different combat builds and compare damage output
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6">
            <h3 className="text-white mb-4">Armour Set</h3>
            <ArmorSelector
              selectedArmor={selectedArmor}
              setSelectedArmor={setSelectedArmor}
            />
          </div>

          <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6">
            <h3 className="text-white mb-4">Weapon</h3>
            <WeaponSelector
              selectedWeapon={selectedWeapon}
              setSelectedWeapon={setSelectedWeapon}
            />
          </div>
        </div>

        <div className="col-span-1">
          <div className="sticky top-6">
            <StatsPanel stats={totalStats} />
            
            <div className="mt-4 bg-[#1a1a1a] border border-gray-800 rounded-lg p-4">
              <h4 className="text-white text-sm mb-3">Quick Actions</h4>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg text-sm mb-2 transition-colors">
                Save Build
              </button>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                Reset to Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}