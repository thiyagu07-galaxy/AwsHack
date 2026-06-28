import React from 'react';
import { Award, Coins, Trophy, BadgeCheck, DollarSign } from 'lucide-react';

const RewardCard = ({ reward }) => {
  const getIcon = () => {
    switch (reward.type) {
      case 'Coins':
        return <Coins className="text-yellow-400" size={24} />;
      case 'Badges':
        return <BadgeCheck className="text-blue-400" size={24} />;
      case 'MVP':
        return <Award className="text-purple-400" size={24} />;
      case 'Champion Trophy':
        return <Trophy className="text-amber-500 animate-bounce" size={24} />;
      case 'Cash Rewards':
        return <DollarSign className="text-emerald-400" size={24} />;
      default:
        return <Award className="text-gray-400" size={24} />;
    }
  };

  const getCriteriaColor = () => {
    switch (reward.criteria) {
      case 'Top 1':
        return 'bg-amber-500/20 text-amber-300 border border-amber-500/30';
      case 'Top 3':
        return 'bg-slate-400/20 text-slate-300 border border-slate-400/30';
      case 'Most Wins':
        return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
      case 'Highest Score':
        return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default:
        return 'bg-purple-500/20 text-purple-300 border border-purple-500/30';
    }
  };

  return (
    <div className="game-card p-5 border border-white/5 bg-[#161B2F] hover:border-purple-500/30 transition-all flex flex-col justify-between">
      <div className="flex items-start justify-between gap-4">
        {/* Left Side: Title and Details */}
        <div className="flex-1">
          <span className={`inline-block px-2.5 py-0.5 text-xs font-bold rounded-full mb-3 ${getCriteriaColor()}`}>
            {reward.criteria}
          </span>
          <h4 className="font-display text-lg font-bold text-white mb-1">
            {reward.name}
          </h4>
          <p className="text-sm font-semibold text-purple-300 mb-2">
            {reward.value}
          </p>
        </div>
        
        {/* Right Side: Icon */}
        <div className="p-3 bg-black/40 rounded-xl border border-white/5 shadow-inner">
          {getIcon()}
        </div>
      </div>
      
      {/* Recipient Footer */}
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5 text-xs text-gray-400">
        <span className="font-medium">Awarded to:</span>
        <span className="font-bold text-gray-200">@{reward.username}</span>
      </div>
    </div>
  );
};

export default RewardCard;
