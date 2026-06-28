import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Lock, Sparkles, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, refreshUser } = useAuth();
  
  const [username, setUsername] = useState(user?.username || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [profileSuccess, setProfileSuccess] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [error, setError] = useState('');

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
        <h1 className="text-3xl font-extrabold">Profile Settings</h1>
        <p className="text-sm text-gray-400 mt-2">Manage credentials, profile photo, and security parameters.</p>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2.5">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Info Card */}
        <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 text-center space-y-4">
          <div className="relative inline-block">
            <img 
              src={user?.profilePicture} 
              alt={user?.username} 
              className="w-24 h-24 rounded-full mx-auto bg-black/40 border-2 border-purple-500 p-1"
            />
            <span className="absolute bottom-1 right-1 bg-purple-600 text-white rounded-full p-1 border border-white/10" title="Super Admin Account">
              🛡️
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold font-display text-white">@{user?.username}</h3>
            <p className="text-xs text-purple-400 font-bold uppercase tracking-wider mt-0.5">{user?.role}</p>
          </div>

          <div className="space-y-2 pt-4 border-t border-white/5 text-left text-xs text-gray-400">
            <div className="flex justify-between">
              <span>Account Type:</span>
              <span className="text-white font-bold">{user?.role} Portal</span>
            </div>
            <div className="flex justify-between">
              <span>System Email:</span>
              <span className="text-white font-bold">{user?.email}</span>
            </div>
            <div className="flex justify-between">
              <span>Current Status:</span>
              <span className="text-emerald-400 font-bold">Active System Administrator</span>
            </div>
          </div>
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
              <label className="form-label">System Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-1">
                <Mail size={12} />
                <span>E-Mail (cannot be changed)</span>
              </label>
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
              Save Changes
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
