import React, { useState, useEffect } from 'react';
import { Search, X, Shield, Star } from 'lucide-react';
import type { Equipment } from '../types';
import { fetchSkyblockItems } from '../utils/itemDatabase';

interface ArmorSelectorProps {
  selectedArmor: {
    helmet: (Equipment & { stars?: number }) | null;
    chestplate: (Equipment & { stars?: number }) | null;
    leggings: (Equipment & { stars?: number }) | null;
    boots: (Equipment & { stars?: number }) | null;
  };
  setSelectedArmor: (armor: any) => void;
}

export function ArmorSelector({ selectedArmor, setSelectedArmor }: ArmorSelectorProps) {
  const [searchTerms, setSearchTerms] = useState({
    helmet: '',
    chestplate: '',
    leggings: '',
    boots: '',
  });
  const [items, setItems] = useState<any[]>([]);
  const [activeSlot, setActiveSlot] = useState<string | null>(null);

  useEffect(() => {
    const loadItems = async () => {
      const data = await fetchSkyblockItems();
      setItems(data);
    };
    loadItems();
  }, []);

  const getFilteredItems = (slot: string) => {
    const search = searchTerms[slot as keyof typeof searchTerms].toLowerCase();
    return items
      .filter(item => {
        const matchesSlot = item.type === slot;
        const matchesSearch = item.name.toLowerCase().includes(search);
        return matchesSlot && matchesSearch;
      })
      .slice(0, 20);
  };

  const selectItem = (slot: string, item: any) => {
    setSelectedArmor({
      ...selectedArmor,
      [slot]: { ...item, stars: item.stars || 0 },
    });
    setActiveSlot(null);
    setSearchTerms({ ...searchTerms, [slot]: '' });
  };

  const removeItem = (slot: string) => {
    setSelectedArmor({
      ...selectedArmor,
      [slot]: null,
    });
  };

  const updateStarLevel = (slot: string, stars: number) => {
    if (selectedArmor[slot as keyof typeof selectedArmor]) {
      setSelectedArmor({
        ...selectedArmor,
        [slot]: {
          ...selectedArmor[slot as keyof typeof selectedArmor],
          stars: Math.min(Math.max(stars, 0), 5),
        },
      });
    }
  };

  const slots = [
    { key: 'helmet', label: 'Helmet' },
    { key: 'chestplate', label: 'Chestplate' },
    { key: 'leggings', label: 'Leggings' },
    { key: 'boots', label: 'Boots' },
  ];

  return (
    <div className="space-y-4">
      {slots.map(({ key, label }) => (
        <div key={key}>
          <label className="text-gray-400 text-sm mb-2 block">{label}</label>
          
          {selectedArmor[key as keyof typeof selectedArmor] ? (
            <div className="bg-[#0d0d0d] border border-gray-800 rounded-lg p-3 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded border border-purple-500/30 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm">
                      {selectedArmor[key as keyof typeof selectedArmor]!.name}
                    </div>
                    <div className="text-purple-400 text-xs capitalize">
                      {selectedArmor[key as keyof typeof selectedArmor]!.rarity}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(key)}
                  className="text-gray-500 hover:text-red-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Star Level Selector */}
              <div className="bg-[#1a1a1a] rounded-lg p-2 flex items-center gap-2">
                <span className="text-gray-400 text-xs">Dungeon Stars:</span>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4, 5].map(starLevel => (
                    <button
                      key={starLevel}
                      onClick={() => updateStarLevel(key, starLevel)}
                      className={`px-2 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${
                        (selectedArmor[key as keyof typeof selectedArmor]?.stars || 0) === starLevel
                          ? 'bg-yellow-500/30 text-yellow-300 border border-yellow-500'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      {starLevel > 0 && <Star className="w-3 h-3" />}
                      {starLevel}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
              <input
                type="text"
                placeholder={`Search ${label.toLowerCase()}...`}
                value={searchTerms[key as keyof typeof searchTerms]}
                onChange={(e) => {
                  setSearchTerms({ ...searchTerms, [key]: e.target.value });
                  setActiveSlot(key);
                }}
                onFocus={() => setActiveSlot(key)}
                className="w-full bg-[#0d0d0d] border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500"
              />
              
              {activeSlot === key && searchTerms[key as keyof typeof searchTerms] && (
                <div className="absolute z-10 mt-1 w-full bg-[#0d0d0d] border border-gray-800 rounded-lg max-h-60 overflow-y-auto">
                  {getFilteredItems(key).map(item => (
                    <button
                      key={item.id}
                      onClick={() => selectItem(key, item)}
                      className="w-full text-left px-4 py-2 hover:bg-gray-800 transition-colors flex items-center gap-3"
                    >
                      <Shield className="w-5 h-5 text-purple-400" />
                      <div>
                        <div className="text-white text-sm">{item.name}</div>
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
                  {getFilteredItems(key).length === 0 && (
                    <div className="px-4 py-3 text-gray-500 text-sm">
                      No items found
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}