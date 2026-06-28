import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import { Trophy, Star, ArrowUpRight } from 'lucide-react';
import LeaderboardCard from '../components/LeaderboardCard';

const Ranks = () => {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    // Fetch and sort teams by points descending
    const list = mockDb.getTeams().sort((a, b) => b.points - a.points);
    setTeams(list);
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Ecosystem Ranks</h1>
        <p className="text-sm text-gray-400 mt-2">Global team ladder standings. High achievements unlock seasonal MVP rewards.</p>
      </div>

      {/* Showcase Grid of Top 3 (Podium highlight) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teams.slice(0, 3).map((t, idx) => {
          const rank = idx + 1;
          const bgColors = [
            'from-yellow-500/20 via-yellow-500/5 to-transparent border-yellow-500/40',
            'from-slate-400/20 via-slate-400/5 to-transparent border-slate-400/30',
            'from-amber-700/20 via-amber-700/5 to-transparent border-amber-700/30'
          ];
          
          return (
            <div 
              key={t.id}
              className={`p-6 rounded-2xl bg-gradient-to-b ${bgColors[idx]} border flex flex-col justify-between items-center text-center shadow-lg relative overflow-hidden`}
            >
              {/* Giant Rank Number in Background */}
              <div className="absolute -bottom-8 -right-8 text-9xl font-black text-white/5 pointer-events-none font-display">
                {rank}
              </div>

              <div className="space-y-3 relative z-10">
                <div className="w-14 h-14 rounded-full bg-black/40 border border-white/10 flex items-center justify-center mx-auto text-2xl">
                  {rank === 1 && "👑"}
                  {rank === 2 && "🥈"}
                  {rank === 3 && "🥉"}
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-white">{t.name}</h3>
                  <p className="text-xs text-purple-400 font-semibold mt-0.5">Captain: @{t.captainName}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 w-full relative z-10">
                <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Score Standing</span>
                <p className="text-3xl font-black text-white font-display mt-1">{t.points} PTS</p>
                <p className="text-[10px] text-gray-500 mt-1 font-semibold">W: {t.wins} / L: {t.losses}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-[#161B2F] rounded-xl border border-white/5 overflow-hidden">
        <div className="p-5 border-b border-white/5">
          <h3 className="font-display font-bold text-lg text-white">Full Team Ladder Standings</h3>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Team Roster</th>
                <th>Captain</th>
                <th>Game Type</th>
                <th>Matches (W/L)</th>
                <th className="text-right">Total Points</th>
              </tr>
            </thead>
            <tbody>
              {teams.map((t, idx) => {
                const rank = idx + 1;
                return (
                  <tr key={t.id} className={rank <= 3 ? "bg-white/2" : ""}>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold ${
                          rank === 1 ? 'bg-yellow-500 text-black' :
                          rank === 2 ? 'bg-slate-300 text-black' :
                          rank === 3 ? 'bg-amber-700 text-white' :
                          'bg-white/5 text-gray-400'
                        }`}>
                          {rank}
                        </span>
                      </div>
                    </td>
                    <td>
                      <p className="font-bold text-white text-sm">{t.name}</p>
                    </td>
                    <td>
                      <p className="text-sm text-gray-300">@{t.captainName}</p>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-purple-300 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                        {t.gameSpecialization}
                      </span>
                    </td>
                    <td>
                      <p className="text-xs text-gray-400 font-semibold">
                        {t.wins} W - {t.losses} L
                      </p>
                    </td>
                    <td className="text-right font-bold text-white font-display">
                      {t.points} PTS
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Ranks;
