import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { User, Mail, Phone, Lock, Sparkles, AlertCircle, Shield } from 'lucide-react';

const Profile = () => {
  const { user, refreshUser } = useAuth();
  
  const [username, setUsername] = useState(user?.username || '');
  const [phone, setPhone] = useState(user?.phone || '');
  
  // Team States
  const [team, setTeam] = useState(null);
  const [teamName, setTeamName] = useState('');
  const [gameSpecialization, setGameSpecialization] = useState('BGMI');

  // Password States
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [profileSuccess, setProfileSuccess] = useState(false);
  const [teamSuccess, setTeamSuccess] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      const myTeam = mockDb.getTeams().find(t => t.captainId === user.id);
      setTeam(myTeam);
      if (myTeam) {
        setTeamName(myTeam.name);
        setGameSpecialization(myTeam.gameSpecialization);
      }
    }
  }, [user]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setError('');

    const session = JSON.parse(localStorage.getItem("gv_session"));
    if (!session) return;

    const updated = {
      ...session,
      username: username,
      phone: phone
    };

    localStorage.setItem("gv_session", JSON.stringify(updated));
    refreshUser();

    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleUpdateTeam = (e) => {
    e.preventDefault();
    setError('');

    if (!teamName.trim()) return;

    // 1. Update user session & DB (teamName)
    const session = JSON.parse(localStorage.getItem("gv_session"));
    if (!session) return;

    const oldName = session.teamName;
    const updatedUser = {
      ...session,
      teamName: teamName.trim(),
      gameSpecialization: gameSpecialization
    };

    localStorage.setItem("gv_session", JSON.stringify(updatedUser));
    
    // 2. Update Team in db
    const teamsList = mockDb.getTeams();
    const updatedTeams = teamsList.map(t => {
      if (t.captainId === user.id) {
        return {
          ...t,
          name: teamName.trim(),
          gameSpecialization: gameSpecialization
        };
      }
      return t;
    });
    // setDbData
    localStorage.setItem("gv_teams", JSON.stringify(updatedTeams));

    // 3. Update any members' teamNames
    const allUsers = mockDb.getUsers();
    const updatedUsersList = allUsers.map(u => {
      if (u.id === user.id) {
        return updatedUser;
      }
      if (u.teamName === oldName) {
        return { ...u, teamName: teamName.trim() };
      }
      return u;
    });
    localStorage.setItem("gv_users", JSON.stringify(updatedUsersList));

    // Update requests
    const allReqs = mockDb.getRequests();
    const updatedReqs = allReqs.map(r => {
      if (r.teamId === team?.id) {
        return { ...r, teamName: teamName.trim() };
      }
      return r;
    });
    localStorage.setItem("gv_requests", JSON.stringify(updatedReqs));

    refreshUser();
    setTeamSuccess(true);
    setTimeout(() => setTeamSuccess(false), 3000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    const session = JSON.parse(localStorage.getItem("gv_session"));
    if (!session) return;

    if (session.password !== password) {
      setError("Incorrect current password.");
      return;
    }

    const updated = {
      ...session,
      password: newPassword
    };

    localStorage.setItem("gv_session", JSON.stringify(updated));
    refreshUser();

    // Reset Form
    setPassword('');
    setNewPassword('');
    setConfirmPassword('');
    
    setPwSuccess(true);
    setTimeout(() => setPwSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Captain Profile Settings</h1>
        <p className="text-sm text-gray-400 mt-2">Configure credentials, team descriptors, and security parameters.</p>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2.5">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Info Column */}
        <div className="space-y-6">
          <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 text-center space-y-4">
            <img 
              src={user?.profilePicture} 
              alt={user?.username} 
              className="w-24 h-24 rounded-full mx-auto bg-black/40 border-2 border-purple-500 p-1"
            />
            <div>
              <h3 className="text-xl font-bold font-display text-white">@{user?.username}</h3>
              <p className="text-xs text-purple-400 font-bold uppercase tracking-wider mt-0.5">{user?.role}</p>
            </div>
            <div className="space-y-2 pt-4 border-t border-white/5 text-left text-xs text-gray-400">
              <div className="flex justify-between">
                <span>Roster Team:</span>
                <span className="text-white font-bold">{team?.name || 'None'}</span>
              </div>
              <div className="flex justify-between">
                <span>Specialization:</span>
                <span className="text-white font-bold">{team?.gameSpecialization || 'None'}</span>
              </div>
              <div className="flex justify-between">
                <span>Contact Email:</span>
                <span className="text-white font-bold">{user?.email}</span>
              </div>
            </div>
          </div>

          {/* Edit Team Settings */}
          {team && (
            <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
              <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
                <Shield size={18} className="text-purple-400" />
                Edit Team Setup
              </h3>

              {teamSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg flex items-center gap-1.5">
                  <Sparkles size={14} />
                  <span>Team settings updated!</span>
                </div>
              )}

              <form onSubmit={handleUpdateTeam} className="space-y-4">
                <div className="form-group">
                  <label className="form-label">Team Name</label>
                  <input 
                    type="text" 
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Game Specialization</label>
                  <select
                    value={gameSpecialization}
                    onChange={(e) => setGameSpecialization(e.target.value)}
                    className="form-select text-xs h-[45px]"
                  >
                    <option value="BGMI">BGMI</option>
                    <option value="Free Fire">Free Fire</option>
                    <option value="Valorant">Valorant</option>
                    <option value="COD">COD Mobile</option>
                    <option value="FIFA">FIFA 24</option>
                  </select>
                </div>

                <button type="submit" className="w-full btn-primary py-2.5 justify-center text-xs">
                  Save Team Details
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Update Profile Form */}
        <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
          <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
            <User size={18} className="text-purple-400" />
            Edit Profile Info
          </h3>

          {profileSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg flex items-center gap-1.5">
              <Sparkles size={14} />
              <span>Info updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="form-group">
              <label className="form-label">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email (cannot be changed)</label>
              <input 
                type="email" 
                value={user?.email}
                disabled
                className="form-input opacity-50 cursor-not-allowed"
              />
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-1">
                <Phone size={12} />
                <span>Contact Number</span>
              </label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-input"
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>

            <button type="submit" className="w-full btn-primary py-2.5 justify-center text-xs">
              Save Profile Details
            </button>
          </form>
        </div>

        {/* Change Password Form */}
        <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
          <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
            <Lock size={18} className="text-purple-400" />
            Update Password
          </h3>

          {pwSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg flex items-center gap-1.5">
              <Sparkles size={14} />
              <span>Password updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">New Password</label>
              <input 
                type="password" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input 
                type="password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="form-input"
                required
              />
            </div>

            <button type="submit" className="w-full btn-primary py-2.5 justify-center text-xs">
              Update Password
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;
