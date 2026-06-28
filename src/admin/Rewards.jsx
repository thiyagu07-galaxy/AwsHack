import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import { Award, Plus, Coins, Trophy, BadgeAlert, ArrowUpRight } from 'lucide-react';
import RewardCard from '../components/RewardCard';

const Rewards = () => {
  const [rewards, setRewards] = useState([]);
  const [users, setUsers] = useState([]);
  const [success, setSuccess] = useState(false);

  // Form states
  const [type, setType] = useState('Coins');
  const [criteria, setCriteria] = useState('Top 1');
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [recipientId, setRecipientId] = useState('');

  useEffect(() => {
    loadRewards();
    setUsers(mockDb.getUsers().filter(u => u.role !== 'Admin'));
  }, []);

  const loadRewards = () => {
    setRewards(mockDb.getRewards());
  };

  const handleDistribute = (e) => {
    e.preventDefault();
    if (!name || !value || !recipientId) return;

    const selectedUser = users.find(u => u.id === parseInt(recipientId, 10));
    if (!selectedUser) return;

    const payload = {
      type,
      criteria,
      name,
      value,
      userId: selectedUser.id,
      username: selectedUser.username
    };

    mockDb.saveReward(payload);
    loadRewards();

    // Reset Form
    setName('');
    setValue('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const getRewardPlaceholder = () => {
    switch (type) {
      case 'Coins': return 'e.g. 5,000 Coins';
      case 'Badges': return 'e.g. Golden Eagle Badge';
      case 'MVP': return 'e.g. MVP Season 1 Medal';
      case 'Champion Trophy': return 'e.g. Esports Champion Gold Trophy';
      case 'Cash Rewards': return 'e.g. $500 USD';
      default: return '';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Award Distribution</h1>
        <p className="text-sm text-gray-400 mt-2">Dispense coins, achievements, custom badges, and cash bounties directly to user profile files.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Distribute Form */}
        <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
          <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
            <Award size={20} className="text-purple-400" />
            Distribute Reward
          </h3>

          {success && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg">
              Reward distributed successfully!
            </div>
          )}

          <form onSubmit={handleDistribute} className="space-y-4">
            
            {/* Recipient */}
            <div className="form-group">
              <label className="form-label">Recipient User</label>
              <select
                value={recipientId}
                onChange={(e) => setRecipientId(e.target.value)}
                className="form-select text-sm h-[45px]"
                required
              >
                <option value="">-- Choose Recipient --</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.role} - @{u.username}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Reward Type */}
              <div className="form-group mb-0">
                <label className="form-label">Reward Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="form-select text-sm h-[45px]"
                >
                  <option value="Coins">Coins</option>
                  <option value="Badges">Badges</option>
                  <option value="MVP">MVP</option>
                  <option value="Champion Trophy">Champion Trophy</option>
                  <option value="Cash Rewards">Cash Rewards</option>
                </select>
              </div>

              {/* Criteria */}
              <div className="form-group mb-0">
                <label className="form-label">Criteria</label>
                <select
                  value={criteria}
                  onChange={(e) => setCriteria(e.target.value)}
                  className="form-select text-sm h-[45px]"
                >
                  <option value="Top 1">Top 1</option>
                  <option value="Top 3">Top 3</option>
                  <option value="Most Wins">Most Wins</option>
                  <option value="Highest Score">Highest Score</option>
                </select>
              </div>
            </div>

            {/* Reward Name */}
            <div className="form-group">
              <label className="form-label">Reward Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Master Marksman Bonus"
                className="form-input"
                required
              />
            </div>

            {/* Value */}
            <div className="form-group">
              <label className="form-label">Reward Value</label>
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={getRewardPlaceholder()}
                className="form-input"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3 justify-center gap-2 cursor-pointer"
            >
              <span>Award Account</span>
              <ArrowUpRight size={16} />
            </button>
          </form>
        </div>

        {/* Distributed History */}
        <div className="lg:col-span-2 bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <h3 className="text-xl font-bold font-display text-white">Award Distribution Log</h3>
            <span className="text-xs text-gray-500 font-bold">{rewards.length} rewarded</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
            {rewards.length === 0 ? (
              <p className="col-span-2 text-center text-gray-500 py-12">No rewards distributed yet.</p>
            ) : (
              rewards.map(reward => (
                <RewardCard key={reward.id} reward={reward} />
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Rewards;
