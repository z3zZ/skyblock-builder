import React, { useState } from 'react';
import { Search, Loader2, Info, BarChart3, Lightbulb, Swords } from 'lucide-react';
import { fetchPlayerData } from '../utils/skycryptApi';
import type { PlayerData } from '../types';

interface PlayerLookupProps {
  onPlayerFound: (data: PlayerData) => void;
}

export function PlayerLookup({ onPlayerFound }: PlayerLookupProps) {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchPlayerData(username);
      if (!data || !data.username) {
        setError('Error: 400 No player found');
        return;
      }
      onPlayerFound(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch player data';
      if (message.includes('404') || message.includes('not found')) {
        setError('Error: 400 No player found');
      } else {
        setError(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-20">
      <div className="text-center mb-8">
        <h2 className="text-white mb-2">Find Your Skyblock Profile</h2>
        <p className="text-gray-400">
          Enter your Minecraft username to analyse your combat stats and get upgrade recommendations
        </p>
      </div>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter Minecraft username..."
            className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg pl-12 pr-32 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !username.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              'Search'
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 text-red-400 mb-4">
          {error}
        </div>
      )}

      <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-4 mb-8 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="text-blue-400 mb-2 font-semibold">📝 Feature Note</p>
          <p className="text-blue-300/80 mb-2">
            Real player data loading is currently in development. Your profile will be found, but we're working on parsing equipment stats from the Hypixel API.
          </p>
          <p className="text-blue-300/80">
            <strong>👉 Try the Build Tester tab</strong> to manually select armor and weapons to calculate your combat potential!
          </p>
        </div>
      </div>

      <div className="text-center mb-8">
        <p className="text-gray-500 text-xs">
          Created by <span className="font-bold text-white">Joshan Randhawa</span>
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 text-center">
          <BarChart3 className="w-8 h-8 text-purple-400 mx-auto mb-3" />
          <h3 className="text-white text-sm mb-1">Real Stats</h3>
          <p className="text-gray-500 text-xs">Fetch live player data from SkyCrypt API</p>
        </div>
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 text-center">
          <Lightbulb className="w-8 h-8 text-purple-400 mx-auto mb-3" />
          <h3 className="text-white text-sm mb-1">Recommendations</h3>
          <p className="text-gray-500 text-xs">Get upgrade paths for your gear</p>
        </div>
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 text-center">
          <Swords className="w-8 h-8 text-purple-400 mx-auto mb-3" />
          <h3 className="text-white text-sm mb-1">Build Testing</h3>
          <p className="text-gray-500 text-xs">Test different setups manually</p>
        </div>
      </div>
    </div>
  );
}