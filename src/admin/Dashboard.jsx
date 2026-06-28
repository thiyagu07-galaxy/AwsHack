import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import { Users, Shield, Trophy, Gamepad2, Award, Zap, TrendingUp, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPlayers: 0,
    totalCaptains: 0,
    totalTeams: 0,
    totalGames: 0,
    totalRewards: 0,
    activeUsers: 0
  });

  useEffect(() => {
    const users = mockDb.getUsers();
    const teams = mockDb.getTeams();
    const games = mockDb.getGames();
    const rewards = mockDb.getRewards();

    setStats({
      totalPlayers: users.filter(u => u.role === 'Player').length,
      totalCaptains: users.filter(u => u.role === 'Captain').length,
      totalTeams: teams.length,
      totalGames: games.length,
      totalRewards: rewards.length,
      activeUsers: users.length // simulating active users as all registered accounts
    });
  }, []);

  // Stats Card data
  const statCards = [
    { label: "Total Players", value: stats.totalPlayers, icon: <Users size={22} />, color: "from-blue-500/20 to-purple-500/5", border: "border-blue-500/30", glow: '#60a5fa' },
    { label: "Total Captains", value: stats.totalCaptains, icon: <Shield size={22} />, color: "from-purple-500/20 to-pink-500/5", border: "border-purple-500/30", glow: '#a78bfa' },
    { label: "Total Teams", value: stats.totalTeams, icon: <Trophy size={22} />, color: "from-amber-500/20 to-orange-500/5", border: "border-amber-500/30", glow: '#fbbf24' },
    { label: "Total Games", value: stats.totalGames, icon: <Gamepad2 size={22} />, color: "from-emerald-500/20 to-teal-500/5", border: "border-emerald-500/30", glow: '#34d399' },
    { label: "Total Rewards", value: stats.totalRewards, icon: <Award size={22} />, color: "from-red-500/20 to-pink-500/5", border: "border-red-500/30", glow: '#f87171' },
    { label: "Active Users", value: stats.activeUsers, icon: <Zap size={22} className="animate-pulse" />, color: "from-indigo-500/20 to-blue-500/5", border: "border-indigo-500/30", glow: '#818cf8' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Futuristic Page Header */}
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">System Dashboard</h1>
        <p className="text-sm text-gray-400 mt-2">Ecosystem metrics, analytics and real-time database state.</p>
      </div>

      {/* Stats Grid with 3D Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, idx) => (
          <div 
            key={idx} 
            className={`stat-card-3d p-6 rounded-2xl bg-gradient-to-br ${card.color} border ${card.border} flex items-center justify-between`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">{card.label}</p>
              <h3 className="text-3xl font-extrabold text-white font-display">{card.value}</h3>
            </div>
            <div className="p-3.5 rounded-xl border border-white/5" style={{ 
              background: 'rgba(0, 0, 0, 0.4)',
              color: card.glow,
              boxShadow: `0 0 15px ${card.glow}20`
            }}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Player Growth (SVG Line) */}
        <div className="p-6 rounded-2xl glass-v2 holo-shine">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-display font-bold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-purple-400" style={{ filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.5))' }} />
              Player Growth (Weekly)
            </h4>
            <span className="text-xs text-gray-500 font-semibold" style={{ color: '#00f2fe' }}>Live Simulation</span>
          </div>

          <div className="relative h-60 w-full">
            {/* SVG Line Chart */}
            <svg className="w-full h-full" viewBox="0 0 500 200">
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Grid Lines */}
              <line x1="50" y1="30" x2="480" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="50" y1="80" x2="480" y2="80" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="50" y1="130" x2="480" y2="130" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
              <line x1="50" y1="170" x2="480" y2="170" stroke="rgba(255,255,255,0.1)" />

              {/* Data path */}
              <path 
                d="M 50 170 L 120 140 L 190 150 L 260 110 L 330 90 L 400 50 L 480 30" 
                fill="none" 
                stroke="#7C3AED" 
                strokeWidth="3" 
                strokeLinecap="round"
                filter="url(#glow)"
              />
              <path 
                d="M 50 170 L 120 140 L 190 150 L 260 110 L 330 90 L 400 50 L 480 30 L 480 170 L 50 170 Z" 
                fill="url(#growthGrad)" 
              />
              
              {/* Data points with glow */}
              {[[50,170],[120,140],[190,150],[260,110],[330,90],[400,50],[480,30]].map(([cx, cy], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="8" fill="#A855F7" opacity="0.15" />
                  <circle cx={cx} cy={cy} r="5" fill="#A855F7" stroke="#FFFFFF" strokeWidth="2" />
                </g>
              ))}

              {/* Labels */}
              {['W1','W2','W3','W4','W5','W6','W7'].map((label, i) => (
                <text key={label} x={50 + i * 71.7} y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">{label}</text>
              ))}
              
              <text x="40" y="170" fill="#9CA3AF" fontSize="10" textAnchor="end">100</text>
              <text x="40" y="130" fill="#9CA3AF" fontSize="10" textAnchor="end">500</text>
              <text x="40" y="80" fill="#9CA3AF" fontSize="10" textAnchor="end">1K</text>
              <text x="40" y="30" fill="#9CA3AF" fontSize="10" textAnchor="end">2K</text>
            </svg>
          </div>
        </div>

        {/* Chart 2: Revenue Analytics (SVG Bars) */}
        <div className="p-6 rounded-2xl glass-v2 holo-shine">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-display font-bold text-white flex items-center gap-2">
              <DollarSign size={18} style={{ color: '#34d399', filter: 'drop-shadow(0 0 4px rgba(52, 211, 153, 0.5))' }} />
              Tournament Revenue & Prize Analytics
            </h4>
            <span className="text-xs font-bold" style={{ color: '#34d399' }}>+18.5% MoM</span>
          </div>

          <div className="relative h-60 w-full">
            {/* SVG Bar Chart */}
            <svg className="w-full h-full" viewBox="0 0 500 200">
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="barGradPurple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              <line x1="50" y1="170" x2="480" y2="170" stroke="rgba(255,255,255,0.1)" />

              {/* Bar 1 */}
              <rect x="70" y="100" width="30" height="70" rx="4" fill="url(#barGrad)" opacity="0.85" />
              <text x="85" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Mar</text>
              <text x="85" y="90" fill="#FFFFFF" fontSize="10" textAnchor="middle">$7K</text>
              
              {/* Bar 2 */}
              <rect x="150" y="80" width="30" height="90" rx="4" fill="url(#barGrad)" opacity="0.85" />
              <text x="165" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Apr</text>
              <text x="165" y="70" fill="#FFFFFF" fontSize="10" textAnchor="middle">$9K</text>

              {/* Bar 3 */}
              <rect x="230" y="60" width="30" height="110" rx="4" fill="url(#barGrad)" opacity="0.85" />
              <text x="245" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">May</text>
              <text x="245" y="50" fill="#FFFFFF" fontSize="10" textAnchor="middle">$12K</text>

              {/* Bar 4 */}
              <rect x="310" y="30" width="30" height="140" rx="4" fill="url(#barGradPurple)" />
              <text x="325" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Jun</text>
              <text x="325" y="20" fill="#7C3AED" fontSize="10" textAnchor="middle" fontWeight="bold">$15K</text>
              
              {/* Bar 5 (Proj) */}
              <rect x="390" y="15" width="30" height="155" rx="4" fill="rgba(124,58,237,0.2)" stroke="#7C3AED" strokeDasharray="2" />
              <text x="405" y="190" fill="#9CA3AF" fontSize="10" textAnchor="middle">Jul*</text>
              <text x="405" y="8" fill="#A855F7" fontSize="9" textAnchor="middle">Proj</text>
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
