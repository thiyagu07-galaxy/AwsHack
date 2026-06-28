import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { Users, Send, ShieldAlert, BadgeInfo, CheckCircle, XCircle, Trash } from 'lucide-react';

const Teams = () => {
  const { user, refreshUser } = useAuth();
  
  const [myTeam, setMyTeam] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [allTeams, setAllTeams] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    loadTeamsState();
  }, [user]);

  const loadTeamsState = () => {
    if (!user) return;
    
    // Check if player is on a team
    const teamsList = mockDb.getTeams();
    setAllTeams(teamsList);

    if (user.teamName) {
      const activeTeam = teamsList.find(t => t.name === user.teamName);
      setMyTeam(activeTeam);
      
      if (activeTeam) {
        const membersList = mockDb.getUsers().filter(u => u.teamName === activeTeam.name);
        setTeamMembers(membersList);
      }
    } else {
      setMyTeam(null);
      setTeamMembers([]);
    }

    // Load player's requests history
    const reqsList = mockDb.getRequests().filter(r => r.playerId === user.id);
    setMyRequests(reqsList);
  };

  const handleSendRequest = (e) => {
    e.preventDefault();
    if (!selectedTeamId) return;

    const chosenTeam = allTeams.find(t => t.id === parseInt(selectedTeamId, 10));
    if (!chosenTeam) return;

    // Check if request already pending
    const exists = myRequests.some(r => r.teamId === chosenTeam.id && r.status === 'Pending');
    if (exists) {
      alert("You already have a pending request for this team.");
      return;
    }

    const payload = {
      playerId: user.id,
      playerName: user.username,
      playerEmail: user.email,
      teamId: chosenTeam.id,
      teamName: chosenTeam.name,
      status: 'Pending'
    };

    mockDb.saveRequest(payload);
    loadTeamsState();
    setSelectedTeamId('');
    
    setSuccessMsg(`Request sent to ${chosenTeam.name}!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleLeaveTeam = () => {
    if (window.confirm("Are you sure you want to leave your team? This will remove you from the active roster.")) {
      const allUsers = mockDb.getUsers();
      const updatedUser = allUsers.find(u => u.id === user.id);
      if (updatedUser) {
        mockDb.saveUser({
          ...updatedUser,
          teamName: '' // Free agent
        });
      }
      
      // Update session
      const session = JSON.parse(localStorage.getItem("gv_session"));
      if (session) {
        localStorage.setItem("gv_session", JSON.stringify({ ...session, teamName: '' }));
      }

      refreshUser();
      loadTeamsState();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Team Rosters</h1>
        <p className="text-sm text-gray-400 mt-2">Manage team registrations, apply to active gaming clans, or review request logs.</p>
      </div>

      {successMsg && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg animate-fade-in flex items-center gap-2">
          <CheckCircle size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {myTeam ? (
        /* ================== PLAYER BELONGS TO TEAM ================== */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-fade-in">
          
          {/* Team Profile Detail Card */}
          <div className="lg:col-span-2 bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
            <div className="flex justify-between items-start pb-4 border-b border-white/5">
              <div>
                <h3 className="text-xl font-bold font-display text-white">{myTeam.name}</h3>
                <p className="text-xs text-purple-400 font-semibold mt-0.5">Specialization: {myTeam.gameSpecialization}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-gray-500">Points Standing</span>
                <p className="text-xl font-black text-white font-display">{myTeam.points} PTS</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                <p className="text-xs text-gray-500 font-bold uppercase">Wins</p>
                <p className="text-2xl font-black text-emerald-400 font-display mt-1">{myTeam.wins}</p>
              </div>
              <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                <p className="text-xs text-gray-500 font-bold uppercase">Losses</p>
                <p className="text-2xl font-black text-red-400 font-display mt-1">{myTeam.losses}</p>
              </div>
              <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                <p className="text-xs text-gray-500 font-bold uppercase">Roster Members</p>
                <p className="text-2xl font-black text-white font-display mt-1">{teamMembers.length}</p>
              </div>
            </div>

            {/* Roster Members list */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-purple-300 uppercase tracking-wider">Active Roster</h4>
              <div className="space-y-2">
                {teamMembers.map(m => (
                  <div key={m.id} className="flex items-center justify-between p-3 rounded-lg bg-black/20 border border-white/5 text-sm">
                    <div className="flex items-center gap-3">
                      <img src={m.profilePicture} alt={m.username} className="w-8 h-8 rounded-full bg-white/5" />
                      <div>
                        <p className="font-bold text-white">@{m.username}</p>
                        <p className="text-[10px] text-gray-500 capitalize">{m.role}</p>
                      </div>
                    </div>
                    {m.role === 'Captain' && (
                      <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-purple-600 text-white shadow-neon">
                        Leader
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Leave team option */}
            <div className="pt-4 border-t border-white/5 flex justify-end">
              <button 
                onClick={handleLeaveTeam}
                className="btn-danger text-xs py-2.5"
              >
                Leave Roster
              </button>
            </div>
          </div>

          {/* Roster analytics */}
          <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4 text-sm text-gray-400">
            <h3 className="text-lg font-bold font-display text-white border-b border-white/5 pb-3">Roster Rules</h3>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex gap-2">
                <span className="text-purple-400 font-bold">1.</span>
                <p>Only the captain can accept new recruits and assign tournament slots.</p>
              </div>
              <div className="flex gap-2">
                <span className="text-purple-400 font-bold">2.</span>
                <p>Roster wins are pooled to compute team scores. Climb together!</p>
              </div>
              <div className="flex gap-2">
                <span className="text-purple-400 font-bold">3.</span>
                <p>You cannot send join requests while registered on an active team.</p>
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* ================== PLAYER IS FREE AGENT ================== */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-fade-in">
          
          {/* Join team Form */}
          <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
            <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <Users size={20} className="text-purple-400" />
              Apply to Team
            </h3>

            <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/10 text-xs text-yellow-500 flex gap-2">
              <BadgeInfo size={18} className="shrink-0 mt-0.5" />
              <span>You are currently a Free Agent. Apply to an active team to climb the global ladder.</span>
            </div>

            <form onSubmit={handleSendRequest} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Choose Clan Team</label>
                <select
                  value={selectedTeamId}
                  onChange={(e) => setSelectedTeamId(e.target.value)}
                  className="form-select text-sm h-[45px]"
                  required
                >
                  <option value="">-- Choose Team Roster --</option>
                  {allTeams.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.gameSpecialization}) - {t.points} PTS
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full btn-primary py-3 justify-center gap-2 cursor-pointer"
              >
                <span>Send Join Request</span>
                <Send size={14} />
              </button>
            </form>
          </div>

          {/* Request history logs */}
          <div className="lg:col-span-2 bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
            <h3 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">
              Application History Log
            </h3>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {myRequests.length === 0 ? (
                <p className="text-center text-gray-500 py-12 text-sm">No applications dispatched yet.</p>
              ) : (
                myRequests.map(req => (
                  <div 
                    key={req.id} 
                    className="p-4 rounded-xl bg-black/20 border border-white/5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-white text-sm">{req.teamName || `Team #${req.teamId}`}</h4>
                      <p className="text-[10px] text-gray-500">Status: {req.status}</p>
                    </div>

                    <div>
                      {req.status === 'Pending' && (
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-300 border border-purple-500/20">
                          Pending Approval
                        </span>
                      )}
                      {req.status === 'Accepted' && (
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                          <CheckCircle size={10} />
                          <span>Accepted</span>
                        </span>
                      )}
                      {req.status === 'Rejected' && (
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-red-500/15 text-red-400 border border-red-500/30 flex items-center gap-1">
                          <XCircle size={10} />
                          <span>Rejected</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default Teams;
