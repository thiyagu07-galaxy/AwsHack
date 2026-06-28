import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { Award } from 'lucide-react';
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

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">My Rewards</h1>
        <p className="text-sm text-gray-400 mt-2">Review badges, gameverse coins, and championship trophy records achieved on your profile.</p>
      </div>

      <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <h3 className="text-xl font-bold font-display text-white">Ecosystem Rewards Log</h3>
          <span className="text-xs text-gray-500 font-bold">{myRewards.length} Achieved</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myRewards.length === 0 ? (
            <div className="col-span-full p-6 rounded-xl border border-white/5 bg-black/20 text-center text-gray-500 py-12">
              No rewards distributed to your account yet. Participate in match queues and apply to high ranking rosters to gain achievements.
            </div>
          ) : (
            myRewards.map(reward => (
              <RewardCard key={reward.id} reward={reward} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Rewards;
