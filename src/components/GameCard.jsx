import React, { useState } from 'react';
import { Gamepad2, Users, FileText, BarChart3, Play } from 'lucide-react';

const GameCard = ({ game, onPlay, onViewRules, onViewLeaderboard }) => {
  const [showLocalRules, setShowLocalRules] = useState(false);

  return (
    <div className="game-card animate-fade-in flex flex-col justify-between h-full holo-shine">
      {/* Game Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-900">
        <img 
          src={game.image} 
          alt={game.name} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1322] via-transparent to-transparent opacity-60 pointer-events-none" />
        <div className="absolute top-2 right-2 px-2.5 py-1 text-xs font-bold rounded flex items-center gap-1.5 backdrop-blur-sm border border-purple-500/30" style={{ background: 'rgba(124, 58, 237, 0.85)' }}>
          <Users size={12} />
          <span>Max: {game.maxPlayers}</span>
        </div>
      </div>

      {/* Game Info */}
      <div className="p-5 flex-1 flex flex-col justify-between relative z-10">
        <div>
          <h3 className="font-display text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Gamepad2 size={20} className="text-purple-400" style={{ filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.5))' }} />
            {game.name}
          </h3>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">
            {game.description}
          </p>
        </div>

        {/* Rule Expansion Block (if toggled) */}
        {showLocalRules && (
          <div className="mb-4 p-3 rounded border border-white/5 text-xs text-gray-300" style={{ background: 'rgba(0, 0, 0, 0.3)' }}>
            <p className="font-bold mb-1" style={{ color: '#00f2fe' }}>Official Rules:</p>
            <p className="whitespace-pre-line leading-relaxed">{game.rules}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2 mt-2 pt-3 border-t border-white/5">
          <button 
            onClick={() => onPlay?.(game)}
            className="flex flex-col items-center justify-center py-2 px-1 text-xs font-semibold text-white rounded transition-all border cursor-pointer"
            style={{ background: 'rgba(124, 58, 237, 0.15)', borderColor: 'rgba(124, 58, 237, 0.2)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(124, 58, 237, 0.6)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(124, 58, 237, 0.3)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(124, 58, 237, 0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <Play size={14} className="mb-1" />
            <span>Play</span>
          </button>
          
          <button 
            onClick={() => {
              if (onViewRules) onViewRules(game);
              else setShowLocalRules(!showLocalRules);
            }}
            className={`flex flex-col items-center justify-center py-2 px-1 text-xs font-semibold text-white rounded transition-all border cursor-pointer ${
              showLocalRules 
                ? 'bg-purple-600/40 border-purple-400/50' 
                : 'bg-white/5 border-white/10'
            }`}
            onMouseEnter={(e) => { if (!showLocalRules) { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; } }}
            onMouseLeave={(e) => { if (!showLocalRules) { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; } }}
          >
            <FileText size={14} className="mb-1" />
            <span>Rules</span>
          </button>

          <button 
            onClick={() => onViewLeaderboard?.(game)}
            className="flex flex-col items-center justify-center py-2 px-1 text-xs font-semibold text-white bg-white/5 rounded transition-all border border-white/10 cursor-pointer"
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
          >
            <BarChart3 size={14} className="mb-1" />
            <span>Leaderboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
