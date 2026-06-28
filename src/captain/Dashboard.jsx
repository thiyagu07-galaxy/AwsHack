import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { Users, Trophy, Award, Bell, Activity, ArrowRight } from 'lucide-react';
import NotificationCard from '../components/NotificationCard';

const Dashboard = ({ setActiveTab }) => {
  const { user, notifications } = useAuth();
  
  const [team, setTeam] = useState(null);
  const [teamRank, setTeamRank] = useState('--');
  const [rewardsCount, setRewardsCount] = useState(0);
  const [pendingRequestsCount, setPendingRequestsCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    
    // Find Team
    const teamsList = mockDb.getTeams();
    const myTeam = teamsList.find(t => t.captainId === user.id);
    setTeam(myTeam);

    if (myTeam) {
      // Find Rank
      const sortedTeams = [...teamsList].sort((a, b) => b.points - a.points);
      const rankIndex = sortedTeams.findIndex(t => t.id === myTeam.id);
      setTeamRank(rankIndex !== -1 ? rankIndex + 1 : '--');

      // Find Pending Requests
      const reqs = mockDb.getRequests().filter(r => r.teamId === myTeam.id && r.status === 'Pending');
      setPendingRequestsCount(reqs.length);
    }

    // Find Rewards
    const revs = mockDb.getRewards().filter(r => r.userId === user.id);
    setRewardsCount(revs.length);

  }, [user]);

  // Mock static matches
  const recentMatches = [
    { opponent: "Frostbite Gaming", game: team?.gameSpecialization || "BGMI", result: "Win", score: "25 - 12", date: "2 Hours ago" },
    { opponent: "Fatal Fury", game: team?.gameSpecialization || "BGMI", result: "Loss", score: "18 - 20", date: "1 Day ago" }
  ];

  const statCards = [
    { label: "My Team", value: team ? team.name : 'No Team', icon: <Users size={20} />, color: 'from-purple-500/20 to-purple-500/5', border: 'border-purple-500/30', glow: '#a78bfa', isText: true },
    { label: "Team Wins", value: team ? team.wins : '0', icon: <Trophy size={20} />, color: 'from-blue-500/20 to-blue-500/5', border: 'border-blue-500/30', glow: '#60a5fa' },
    { label: "Current Rank", value: `#${teamRank}`, icon: <Activity size={20} />, color: 'from-amber-500/20 to-amber-500/5', border: 'border-amber-500/30', glow: '#fbbf24' },
    { label: "Rewards Earned", value: rewardsCount, icon: <Award size={20} />, color: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/30', glow: '#34d399' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Futuristic Page Header */}
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Captain Command Center</h1>
        <p className="text-sm text-gray-400 mt-2">Monitor roster operations, analyze team rankings, and review player recruitment files.</p>
      </div>

      {/* Stats Cards with 3D effect */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div 
            key={idx}
            className={`stat-card-3d p-6 rounded-2xl bg-gradient-to-br ${card.color} border ${card.border} flex items-center justify-between`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">{card.label}</p>
              <h3 className={`${card.isText ? 'text-xl truncate max-w-[150px]' : 'text-3xl'} font-extrabold text-white font-display`}>
                {card.value}
              </h3>
            </div>
            <div className="p-3 rounded-xl border border-white/5" style={{ background: 'rgba(0,0,0,0.4)', color: card.glow, boxShadow: `0 0 12px ${card.glow}20` }}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Activity & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Recruits & Matches */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Pending Alerts block */}
          {pendingRequestsCount > 0 && (
            <div className="p-4 rounded-xl border flex items-center justify-between animate-fade-in holo-shine" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(0, 242, 254, 0.04))', borderColor: 'rgba(124, 58, 237, 0.3)', boxShadow: '0 0 20px rgba(124, 58, 237, 0.1)' }}>
              <div className="flex items-center gap-3">
                <span className="text-lg">📢</span>
                <div>
                  <p className="text-sm font-bold text-white">Pending Team Requests Available</p>
                  <p className="text-xs text-gray-400">You have {pendingRequestsCount} player join requests waiting for your approval.</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('teams')}
                className="btn-primary py-1.5 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Requests</span>
                <ArrowRight size={12} />
              </button>
            </div>
          )}

          {/* Recent Matches */}
          <div className="p-6 rounded-xl glass-v2 space-y-4">
            <h3 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3 section-header-accent">
              Roster Match History
            </h3>
            
            <div className="space-y-3">
              {recentMatches.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-white/5 text-sm holo-shine" style={{ background: 'rgba(0, 0, 0, 0.2)' }}>
                  <div className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${m.result === 'Win' ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ boxShadow: m.result === 'Win' ? '0 0 8px rgba(16, 185, 129, 0.5)' : '0 0 8px rgba(239, 68, 68, 0.5)' }} />
                    <div>
                      <p className="font-semibold text-white">vs {m.opponent}</p>
                      <p className="text-xs text-gray-500">{m.game} • {m.date}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`font-bold font-display ${m.result === 'Win' ? 'text-emerald-400' : 'text-red-400'}`}>
                      {m.result}
                    </p>
                    <p className="text-xs text-gray-400 font-semibold">{m.score}</p>
                  </div>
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
