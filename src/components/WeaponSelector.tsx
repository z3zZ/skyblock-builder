import React, { useState, useEffect } from 'react';
import { Search, X, Sword } from 'lucide-react';
import type { Equipment } from '../types';
import { fetchSkyblockItems } from '../utils/itemDatabase';

interface WeaponSelectorProps {
  selectedWeapon: Equipment | null;
  setSelectedWeapon: (weapon: Equipment | null) => void;
}

export function WeaponSelector({ selectedWeapon, setSelectedWeapon }: WeaponSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const loadItems = async () => {
      const data = await fetchSkyblockItems();
      setItems(data);
    };
    loadItems();
  }, []);

  const getFilteredItems = () => {
    const search = searchTerm.toLowerCase();
    return items
      .filter(item => {
        const matchesType = item.type === 'weapon';
        const matchesSearch = item.name.toLowerCase().includes(search);
        return matchesType && matchesSearch;
      })
      .slice(0, 20);
  };

  const selectWeapon = (item: any) => {
    setSelectedWeapon(item);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div>
      {selectedWeapon ? (
        <div className="bg-[#0d0d0d] border border-gray-800 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded border border-red-500/30 flex items-center justify-center">
              <Sword className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <div className="text-white">{selectedWeapon.name}</div>
              <div className="text-purple-400 text-sm capitalize">{selectedWeapon.rarity}</div>
              <div className="text-gray-400 text-xs mt-1 flex items-center gap-2">
                {selectedWeapon.stats.damage && (
                  <span className="flex items-center gap-1">
                    <Sword className="w-3 h-3" /> {selectedWeapon.stats.damage}
                  </span>
                )}
                {selectedWeapon.stats.strength && (
                  <span>• Strength {selectedWeapon.stats.strength}</span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelectedWeapon(null)}
            className="text-gray-500 hover:text-red-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      ) : (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          <input
            type="text"
            placeholder="Search weapons..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            className="w-full bg-[#0d0d0d] border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500"
          />
          
          {isOpen && searchTerm && (
            <div className="absolute z-10 mt-1 w-full bg-[#0d0d0d] border border-gray-800 rounded-lg max-h-80 overflow-y-auto">
              {getFilteredItems().map(item => (
                <button
                  key={item.id}
                  onClick={() => selectWeapon(item)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-800 transition-colors flex items-center gap-3"
                >
                  <Sword className="w-5 h-5 text-red-400" />
                  <div>
                    <div className="text-white">{item.name}</div>
                    <div className={`text-xs capitalize ${
                      item.rarity === 'legendary' ? 'text-yellow-400' :
                      item.rarity === 'epic' ? 'text-purple-400' :
                      item.rarity === 'rare' ? 'text-blue-400' :
                      'text-gray-400'
                    }`}>
                      {item.rarity}
                    </div>
                  </div>
                </button>
              ))}
              {getFilteredItems().length === 0 && (
                <div className="px-4 py-3 text-gray-500 text-sm">
                  No weapons found
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}