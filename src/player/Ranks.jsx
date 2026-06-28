import React from 'react';
import LeaderboardCard from '../components/LeaderboardCard';
import { Trophy } from 'lucide-react';

const Ranks = () => {
  // Global player ranking list (Wins/Points)
  const rankingList = [
    { rank: 1, name: "Sniper_Elite", value: 42, points: 1260, subtext: "Team: Apex Predators" },
    { rank: 2, name: "Viper_Striker", value: 38, points: 1140, subtext: "Team: Fatal Fury" },
    { rank: 3, name: "Ghost_Reaper", value: 35, points: 1050, subtext: "Team: Frostbite Gaming" },
    { rank: 4, name: "Shadow_Runner", value: 31, points: 930, subtext: "Free Agent" },
    { rank: 5, name: "Apex_Hunter", value: 29, points: 870, subtext: "Team: Apex Predators" },
    { rank: 6, name: "Neo_Phoenix", value: 25, points: 750, subtext: "Free Agent" },
    { rank: 7, name: "Bullet_Proof", value: 22, points: 660, subtext: "Team: Iron Clad" }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Global Standings</h1>
        <p className="text-sm text-gray-400 mt-2">Ecosystem player ladder standings. Ranks are compiled dynamically based on verified match wins.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rankingList.slice(0, 3).map((p) => (
          <div 
            key={p.rank} 
            className="p-6 rounded-2xl bg-gradient-to-b from-purple-500/10 to-transparent border border-white/5 text-center flex flex-col justify-between items-center shadow-lg relative overflow-hidden"
          >
            <div className="absolute -bottom-8 -right-8 text-9xl font-black text-white/5 pointer-events-none font-display">
              {p.rank}
            </div>

            <div className="space-y-3 relative z-10">
              <div className="w-14 h-14 rounded-full bg-black/40 border border-white/10 flex items-center justify-center mx-auto text-2xl">
                {p.rank === 1 && "👑"}
                {p.rank === 2 && "🥈"}
                {p.rank === 3 && "🥉"}
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-white">@{p.name}</h3>
                <p className="text-xs text-purple-400 font-semibold mt-0.5">{p.subtext}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 w-full relative z-10">
              <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Score Standing</span>
              <p className="text-2xl font-black text-white font-display mt-1">{p.points} PTS</p>
              <p className="text-[10px] text-gray-500 mt-1 font-semibold">{p.value} Matches Won</p>
            </div>
          </div>
        ))}
      </div>

      {/* Ranks Table */}
      <div className="bg-[#161B2F] rounded-xl border border-white/5 overflow-hidden">
        <div className="p-5 border-b border-white/5">
          <h3 className="font-display font-bold text-lg text-white">Full Global Standings Table</h3>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player Alias</th>
                <th>Affiliation</th>
                <th>Wins Count</th>
                <th className="text-right">Leaderboard Points</th>
              </tr>
            </thead>
            <tbody>
              {rankingList.map((p) => (
                <tr key={p.rank}>
                  <td>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold ${
                      p.rank === 1 ? 'bg-yellow-500 text-black' :
                      p.rank === 2 ? 'bg-slate-300 text-black' :
                      p.rank === 3 ? 'bg-amber-700 text-white' :
                      'bg-white/5 text-gray-400'
                    }`}>
                      {p.rank}
                    </span>
                  </td>
                  <td>
                    <p className="font-bold text-white text-sm">@{p.name}</p>
                  </td>
                  <td>
                    <p className="text-sm text-gray-400">{p.subtext}</p>
                  </td>
                  <td>
                    <p className="text-xs font-semibold text-emerald-400">{p.value} Wins</p>
                  </td>
                  <td className="text-right font-bold text-white font-display">
                    {p.points} PTS
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Ranks;
