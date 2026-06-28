import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { Gamepad2, Trophy, Award, Bell, Activity, Target } from 'lucide-react';
import NotificationCard from '../components/NotificationCard';

const Dashboard = () => {
  const { user, notifications } = useAuth();
  
  const [rewardsCount, setRewardsCount] = useState(0);
  const [personalRank, setPersonalRank] = useState('Free Agent');

  useEffect(() => {
    if (!user) return;
    
    // Find Rewards
    const revs = mockDb.getRewards().filter(r => r.userId === user.id);
    setRewardsCount(revs.length);

    if (user.teamName) {
      setPersonalRank(`Roster: ${user.teamName}`);
    } else {
      setPersonalRank("Free Agent");
    }

  }, [user]);

  // Mock static player stats
  const stats = {
    gamesPlayed: 14,
    wins: 9,
    losses: 5
  };

  const recentMatches = [
    { opponent: "Capt_Ghost (Valorant)", result: "Win", score: "13 - 8", date: "4 Hours ago" },
    { opponent: "Viper_Striker (BGMI)", result: "Loss", score: "Rank #4 Squad", date: "1 Day ago" }
  ];

  const personalAchievements = [
    { title: "Alpha Recruit", date: "Joined Gameverse Ecosystem", active: true },
    { title: "Marksman Elite", date: "Unlocks at 5+ Valorant wins", active: user.teamName ? true : false }
  ];

  const statCards = [
    { label: "Games Played", value: stats.gamesPlayed, icon: <Gamepad2 size={20} />, color: 'from-purple-500/20 to-purple-500/5', border: 'border-purple-500/30', glow: '#a78bfa' },
    { label: "My Wins", value: stats.wins, icon: <Trophy size={20} />, color: 'from-blue-500/20 to-blue-500/5', border: 'border-blue-500/30', glow: '#60a5fa' },
    { label: "Current Standing", value: personalRank, icon: <Activity size={20} />, color: 'from-amber-500/20 to-amber-500/5', border: 'border-amber-500/30', glow: '#fbbf24', isText: true },
    { label: "Rewards", value: rewardsCount, icon: <Award size={20} />, color: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/30', glow: '#34d399' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Futuristic Page Header */}
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Player Dashboard</h1>
        <p className="text-sm text-gray-400 mt-2">Track career stats, review game logs, and check pending team applications.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div 
            key={idx}
            className={`stat-card-3d p-6 rounded-2xl bg-gradient-to-br ${card.color} border ${card.border} flex items-center justify-between`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">{card.label}</p>
              <h3 className={`${card.isText ? 'text-md truncate max-w-[150px] mt-2' : 'text-3xl'} font-extrabold text-white font-display`}>
                {card.value}
              </h3>
            </div>
            <div className="p-3 rounded-xl border border-white/5" style={{ background: 'rgba(0,0,0,0.4)', color: card.glow, boxShadow: `0 0 12px ${card.glow}20` }}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Recruits & Matches */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Match Log */}
          <div className="p-6 rounded-xl glass-v2 space-y-4">
            <h3 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3 section-header-accent">
              Recent Player Match Log
            </h3>
            <div className="space-y-3">
              {recentMatches.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-lg border border-white/5 holo-shine" style={{ background: 'rgba(0, 0, 0, 0.2)' }}>
                  <div className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${m.result === 'Win' ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ boxShadow: m.result === 'Win' ? '0 0 8px rgba(16, 185, 129, 0.5)' : '0 0 8px rgba(239, 68, 68, 0.5)' }} />
                    <div>
                      <p className="text-sm font-semibold text-white">vs {m.opponent}</p>
                      <p className="text-xs text-gray-500">{m.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold font-display ${m.result === 'Win' ? 'text-emerald-400' : 'text-red-400'}`}>
                      {m.result}
                    </p>
                    <p className="text-xs text-gray-400">{m.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Checklist */}
          <div className="p-6 rounded-xl glass-v2 space-y-4">
            <h3 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3 section-header-accent">
              System Achievements
            </h3>
            <div className="space-y-3">
              {personalAchievements.map((ach, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-white/5 holo-shine" style={{ background: 'rgba(0, 0, 0, 0.2)' }}>
                  <div className="flex items-center gap-3">
                    <Target size={16} className={ach.active ? "text-purple-400" : "text-gray-600"} style={ach.active ? { filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.5))' } : {}} />
                    <div>
                      <p className={`text-sm font-semibold ${ach.active ? 'text-white' : 'text-gray-500 line-through'}`}>{ach.title}</p>
                      <p className="text-xs text-gray-500">{ach.date}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    ach.active ? 'bg-purple-500/20 text-purple-300' : 'bg-gray-800 text-gray-600'
                  }`} style={ach.active ? { boxShadow: '0 0 8px rgba(124, 58, 237, 0.2)' } : {}}>
                    {ach.active ? 'Earned' : 'Locked'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications Column */}
        <div className="p-6 rounded-xl glass-v2 space-y-4 h-full flex flex-col">
          <h3 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3 flex items-center gap-2">
            <Bell size={18} className="text-purple-400" style={{ filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.5))' }} />
            Ecosystem Bulletins
          </h3>
          <div className="space-y-4 overflow-y-auto max-h-[350px] flex-1 pr-1">
            {notifications.length === 0 ? (
              <p className="text-center text-gray-500 py-12 text-sm">No bulletins published by admins.</p>
            ) : (
              notifications.map(n => (
                <NotificationCard key={n.id} notification={n} />
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
