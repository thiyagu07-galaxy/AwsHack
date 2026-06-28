import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import GameCard from '../components/GameCard';
import { Gamepad2, Info } from 'lucide-react';

const Games = () => {
  const [games, setGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);
  const [loadingGame, setLoadingGame] = useState(false);

  useEffect(() => {
    setGames(mockDb.getGames());
  }, []);

  const handlePlay = (game) => {
    setSelectedGame(game);
    setLoadingGame(true);
    // Simulate game launching sequence
    setTimeout(() => {
      setLoadingGame(false);
    }, 2500);
  };

  const handleClosePlay = () => {
    setSelectedGame(null);
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Ecosystem Games</h1>
        <p className="text-sm text-gray-400 mt-2">Browse active titles, review rule documents, or launch lobbies directly in your browser.</p>
      </div>

      {/* Simulated Game launcher panel */}
      {selectedGame && (
        <div className="bg-[#161B2F] p-6 rounded-xl border border-purple-500/30 animate-fade-in relative overflow-hidden">
          {/* Neon scan lines overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(124,58,237,0.05)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none" />
          
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
              <h3 className="text-xl font-bold font-display text-white">
                Launching Connection: {selectedGame.name}
              </h3>
              <p className="text-xs text-purple-400 font-semibold">Simulating secure Gameverse client handshakes...</p>
            </div>
            <button 
              onClick={handleClosePlay}
              className="text-xs font-semibold text-red-400 hover:underline bg-transparent border-none cursor-pointer"
            >
              Terminate Session
            </button>
          </div>

          <div className="flex flex-col items-center justify-center p-8 bg-black/40 rounded-lg border border-white/5 relative z-10">
            {loadingGame ? (
              <div className="space-y-4 text-center">
                <div className="w-12 h-12 rounded-full border-2 border-t-purple-500 border-r-transparent border-l-transparent border-b-transparent animate-spin mx-auto" />
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest animate-pulse">Allocating Client Port...</p>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <span className="text-4xl">🎮</span>
                <p className="text-sm text-emerald-400 font-bold">Successfully Connected to Lobby!</p>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  Vanguard anticheat checks completed. Roster reporting active. You are now reporting match telemetry to the Gameverse backend service.
                </p>
                <button 
                  onClick={handleClosePlay}
                  className="btn-primary py-2 px-6 text-xs cursor-pointer"
                >
                  Return to Games Lobby
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map(game => (
          <GameCard 
            key={game.id} 
            game={game}
            onPlay={handlePlay}
            onViewLeaderboard={(g) => alert(`Displaying simulated leaderboards for ${g.name}...`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Games;
