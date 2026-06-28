import React from 'react';

const LeaderboardCard = ({ rank, name, value, subtext, type = "player" }) => {
  const isTop3 = rank <= 3;

  const getRankBadgeClass = () => {
    switch (rank) {
      case 1:
        return "bg-yellow-500 text-black font-extrabold shadow-[0_0_12px_rgba(234,179,8,0.5)] border border-yellow-300";
      case 2:
        return "bg-slate-300 text-black font-extrabold shadow-[0_0_12px_rgba(203,213,225,0.4)] border border-slate-100";
      case 3:
        return "bg-amber-700 text-white font-extrabold shadow-[0_0_12px_rgba(180,83,9,0.4)] border border-amber-600";
      default:
        return "bg-white/10 text-gray-300 border border-white/5";
    }
  };

  const getCardBorderClass = () => {
    if (rank === 1) return "border-yellow-500/30 bg-gradient-to-r from-yellow-500/5 to-transparent";
    if (rank === 2) return "border-slate-400/20";
    if (rank === 3) return "border-amber-700/20";
    return "border-white/5";
  };

  return (
    <div className={`game-card p-4 flex items-center justify-between border ${getCardBorderClass()} hover:border-purple-500/20 transition-all`}>
      <div className="flex items-center gap-4">
        {/* Rank Indicator */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${getRankBadgeClass()}`}>
          {rank === 1 && "👑"}
          {rank === 2 && "🥈"}
          {rank === 3 && "🥉"}
          {rank > 3 && rank}
        </div>

        {/* Competitor Profile */}
        <div>
          <h4 className="font-display font-bold text-white flex items-center gap-1.5 text-base">
            {name}
          </h4>
          {subtext && (
            <p className="text-xs text-purple-400 font-medium">
              {subtext}
            </p>
          )}
        </div>
      </div>

      {/* Points or Wins display */}
      <div className="text-right">
        <p className="text-lg font-extrabold text-white font-display">
          {value}
        </p>
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
          {type === "team" ? "POINTS" : "WINS"}
        </p>
      </div>
    </div>
  );
};

export default LeaderboardCard;
