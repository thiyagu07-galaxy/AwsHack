import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { Award, Trophy, Zap, AlertCircle } from 'lucide-react';
import RewardCard from '../components/RewardCard';

const Rewards = () => {
  const { user } = useAuth();
  const [myRewards, setMyRewards] = useState([]);

  useEffect(() => {
    if (user) {
      const list = mockDb.getRewards().filter(r => r.userId === user.id);
      setMyRewards(list);
    }
  }, [user]);

  // Captain static milestones
  const milestones = [
    { title: "Best Team Award", criteria: "Achieve Top 1 Rank on Ladder", status: "Incomplete", detail: "Gain 750 points to unlock" },
    { title: "Season Champion Trophy", criteria: "Win the Gameverse Season Final", status: "Incomplete", detail: "Qualifiers starting soon" },
    { title: "Season Top Captain", criteria: "Distribute 5+ MVP awards to squad players", status: "Incomplete", detail: "Unlocks MVP Leader title" }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Championship Achievements</h1>
        <p className="text-sm text-gray-400 mt-2">Review team trophies, captain milestones, and system cash payouts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left: Earned rewards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 bg-[#161B2F] rounded-xl border border-white/5 pb-3">
            <h3 className="font-display font-bold text-lg text-white mb-1">My Achieved Rewards</h3>
            <p className="text-xs text-gray-400">Awarded to @{user?.username} by administrator authorities.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {myRewards.length === 0 ? (
              <div className="col-span-2 p-6 rounded-xl border border-white/5 bg-[#161B2F] text-center text-gray-500 py-12">
                No rewards received yet. Play matches to climb rank and claim bounties!
              </div>
            ) : (
              myRewards.map(reward => (
                <RewardCard key={reward.id} reward={reward} />
              ))
            )}
          </div>
        </div>

        {/* Right: Milestones */}
        <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
          <h3 className="text-lg font-bold font-display text-white pb-3 border-b border-white/5 flex items-center gap-2">
            <Trophy size={18} className="text-purple-400" />
            Seasonal Milestones
          </h3>

          <div className="space-y-4">
            {milestones.map((m, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-black/20 border border-white/5 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-white text-sm">{m.title}</h4>
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-extrabold uppercase text-[9px] tracking-wider">
                    {m.status}
                  </span>
                </div>
                <p className="text-gray-400 font-medium">Criteria: {m.criteria}</p>
                <div className="flex items-center gap-1.5 text-[10px] text-purple-400 font-semibold pt-1 border-t border-white/5">
                  <Zap size={10} />
                  <span>{m.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Rewards;
