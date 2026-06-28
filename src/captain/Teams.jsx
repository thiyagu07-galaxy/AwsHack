import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { Users, UserPlus, ShieldX, Check, X, ShieldAlert, Award, FileSpreadsheet } from 'lucide-react';

const Teams = () => {
  const { user } = useAuth();
  
  const [team, setTeam] = useState(null);
  const [members, setMembers] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (user) {
      loadTeamDetails();
    }
  }, [user]);

  const loadTeamDetails = () => {
    const teamsList = mockDb.getTeams();
    const myTeam = teamsList.find(t => t.captainId === user.id);
    setTeam(myTeam);

    if (myTeam) {
      // Load team members from users list
      const allUsers = mockDb.getUsers();
      const teamMembers = allUsers.filter(u => u.teamName === myTeam.name && u.role === 'Player');
      setMembers(teamMembers);

      // Load incoming pending requests
      const allReqs = mockDb.getRequests();
      const pendingReqs = allReqs.filter(r => r.teamId === myTeam.id && r.status === 'Pending');
      setRequests(pendingReqs);
    }
  };

  const handleAcceptRequest = (req) => {
    // 1. Update Request status to Accepted
    mockDb.saveRequest({
      ...req,
      status: 'Accepted'
    });

    // 2. Set player's teamName to this team
    const allUsers = mockDb.getUsers();
    const player = allUsers.find(u => u.id === req.playerId);
    if (player) {
      mockDb.saveUser({
        ...player,
        teamName: team.name
      });
    }

    loadTeamDetails();
  };

  const handleRejectRequest = (req) => {
    // Update Request status to Rejected
    mockDb.saveRequest({
      ...req,
      status: 'Rejected'
    });

    loadTeamDetails();
  };

  const handleRemoveMember = (memberId) => {
    if (window.confirm("Are you sure you want to remove this player from the team roster?")) {
      const allUsers = mockDb.getUsers();
      const player = allUsers.find(u => u.id === memberId);
      if (player) {
        mockDb.saveUser({
          ...player,
          teamName: '' // Free agent again
        });
      }
      loadTeamDetails();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Roster Management</h1>
        <p className="text-sm text-gray-400 mt-2">Review team composition, process player recruitment applications, and configure matching logs.</p>
      </div>

      {!team ? (
        <div className="p-6 rounded-xl border border-white/5 bg-[#161B2F] text-center text-gray-500 py-12">
          Could not resolve team setup. Please check your Captain Profile settings.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left Column: Team info & Members */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Team Info Panel */}
            <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <div>
                  <h3 className="text-xl font-bold font-display text-white">{team.name}</h3>
                  <p className="text-xs text-purple-400 font-semibold mt-0.5">Game Specialization: {team.gameSpecialization}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 uppercase font-bold">Roster Standing</p>
                  <p className="text-lg font-black text-white font-display">{team.points} Points</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                  <p className="text-xs text-gray-500 font-bold uppercase">Wins</p>
                  <p className="text-2xl font-black text-emerald-400 font-display mt-1">{team.wins}</p>
                </div>
                <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                  <p className="text-xs text-gray-500 font-bold uppercase">Losses</p>
                  <p className="text-2xl font-black text-red-400 font-display mt-1">{team.losses}</p>
                </div>
                <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                  <p className="text-xs text-gray-500 font-bold uppercase">Members</p>
                  <p className="text-2xl font-black text-white font-display mt-1">{members.length + 1}</p>
                </div>
                <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                  <p className="text-xs text-gray-500 font-bold uppercase">Win Ratio</p>
                  <p className="text-xl font-black text-purple-400 font-display mt-1.5">
                    {team.wins + team.losses > 0 
                      ? ((team.wins / (team.wins + team.losses)) * 100).toFixed(0) + '%' 
                      : '0%'}
                  </p>
                </div>
              </div>
            </div>

            {/* Members List */}
            <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
              <h3 className="text-xl font-bold font-display text-white pb-3 border-b border-white/5 flex items-center gap-2">
                <Users size={20} className="text-purple-400" />
                Active Team Roster
              </h3>

              <div className="space-y-3">
                {/* Captain Row */}
                <div className="flex items-center justify-between p-3.5 rounded-lg bg-purple-500/5 border border-purple-500/20">
                  <div className="flex items-center gap-3">
                    <img src={user.profilePicture} alt="captain" className="w-10 h-10 rounded-full border border-purple-400/30" />
                    <div>
                      <p className="font-bold text-white text-sm">@{user.username}</p>
                      <p className="text-xs text-purple-400 font-semibold uppercase">Team Captain (Owner)</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-purple-500 text-white shadow-neon">
                    Leader
                  </span>
                </div>

                {/* Player Rows */}
                {members.length === 0 ? (
                  <p className="text-center text-gray-500 py-6 text-sm">No player members currently in team. Process applications below.</p>
                ) : (
                  members.map(m => (
                    <div key={m.id} className="flex items-center justify-between p-3.5 rounded-lg bg-black/20 border border-white/5 hover:border-white/10 transition-colors">
                      <div className="flex items-center gap-3">
                        <img src={m.profilePicture} alt={m.username} className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-bold text-white text-sm">@{m.username}</p>
                          <p className="text-xs text-gray-400">{m.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveMember(m.id)}
                        className="py-1.5 px-3 text-xs bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded border-none transition-colors cursor-pointer font-bold"
                      >
                        Remove Member
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Incoming recruitment requests */}
          <div className="space-y-6">
            
            {/* Incoming Requests Panel */}
            <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
              <h3 className="text-lg font-bold font-display text-white pb-3 border-b border-white/5 flex items-center gap-2">
                <UserPlus size={18} className="text-purple-400" />
                Recruitment Requests
              </h3>

              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                {requests.length === 0 ? (
                  <p className="text-center text-gray-500 py-12 text-xs">No pending requests to join.</p>
                ) : (
                  requests.map(req => (
                    <div key={req.id} className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-3">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${req.playerName}`} 
                          alt={req.playerName} 
                          className="w-8 h-8 rounded-full bg-white/5 border border-purple-500/20" 
                        />
                        <div>
                          <p className="text-sm font-bold text-white">@{req.playerName}</p>
                          <p className="text-[10px] text-gray-500">wants to join</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAcceptRequest(req)}
                          className="flex-1 py-1.5 text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white rounded flex items-center justify-center gap-1 cursor-pointer border-none"
                        >
                          <Check size={12} />
                          <span>Accept</span>
                        </button>
                        <button
                          onClick={() => handleRejectRequest(req)}
                          className="flex-1 py-1.5 text-xs font-bold bg-white/5 hover:bg-white/10 text-gray-300 rounded flex items-center justify-center gap-1 cursor-pointer border-none border border-white/10"
                        >
                          <X size={12} />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Team Match History Stats */}
            <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
              <h3 className="text-lg font-bold font-display text-white pb-3 border-b border-white/5 flex items-center gap-2">
                <FileSpreadsheet size={18} className="text-purple-400" />
                Competency Analytics
              </h3>
              
              <div className="space-y-3 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Win Rate Points:</span>
                  <span className="text-white font-bold">{team.wins * 30} pts</span>
                </div>
                <div className="flex justify-between">
                  <span>Tournament Bonus:</span>
                  <span className="text-white font-bold">150 pts</span>
                </div>
                <div className="flex justify-between">
                  <span>Deduction (Losses):</span>
                  <span className="text-red-400 font-bold">-{team.losses * 10} pts</span>
                </div>
                <div className="flex justify-between pt-2.5 border-t border-white/5 font-semibold text-sm">
                  <span className="text-white">Active Total Score:</span>
                  <span className="text-purple-400 font-extrabold">{team.points} pts</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Teams;
