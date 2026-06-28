import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDb } from '../services/mockDb';
import { User, Mail, Phone, Lock, Sparkles, AlertCircle, Star, MessageSquare } from 'lucide-react';

const Profile = () => {
  const { user, refreshUser } = useAuth();
  
  const [username, setUsername] = useState(user?.username || '');
  const [phone, setPhone] = useState(user?.phone || '');

  // Feedback states
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [myFeedbacks, setMyFeedbacks] = useState([]);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Password States
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [profileSuccess, setProfileSuccess] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadFeedbackHistory();
  }, [user]);

  const loadFeedbackHistory = () => {
    if (user) {
      const fbs = mockDb.getFeedback().filter(f => f.playerName === user.username);
      setMyFeedbacks(fbs);
    }
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setError('');

    const session = JSON.parse(localStorage.getItem("gv_session"));
    if (!session) return;

    const oldName = session.username;
    const updated = {
      ...session,
      username: username,
      phone: phone
    };

    localStorage.setItem("gv_session", JSON.stringify(updated));
    
    // Update Users DB
    const allUsers = mockDb.getUsers();
    const updatedUsersList = allUsers.map(u => {
      if (u.id === user.id) return updated;
      return u;
    });
    localStorage.setItem("gv_users", JSON.stringify(updatedUsersList));

    // Update feedbacks username references
    const allFeedbacks = mockDb.getFeedback();
    const updatedFbs = allFeedbacks.map(f => {
      if (f.playerName === oldName) return { ...f, playerName: username };
      return f;
    });
    localStorage.setItem("gv_feedback", JSON.stringify(updatedFbs));

    refreshUser();
    loadFeedbackHistory();

    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleSendFeedback = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const payload = {
      playerName: user.username,
      rating: rating,
      comment: comment.trim()
    };

    mockDb.saveFeedback(payload);
    loadFeedbackHistory();
    setComment('');
    setRating(5);
    
    setFeedbackSuccess(true);
    setTimeout(() => setFeedbackSuccess(false), 3000);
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
        <p className="text-sm text-gray-400 mt-2">Configure credentials, submit rating feedbacks, and update security passwords.</p>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2.5">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Col: Info & Password */}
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
                <span className="text-white font-bold">{user?.teamName || 'Free Agent'}</span>
              </div>
              <div className="flex justify-between">
                <span>Email Address:</span>
                <span className="text-white font-bold">{user?.email}</span>
              </div>
            </div>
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
                  className="form-input text-xs"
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
                  className="form-input text-xs"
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
                  className="form-input text-xs"
                  required
                />
              </div>

              <button type="submit" className="w-full btn-primary py-2 px-4 justify-center text-xs">
                Update Password
              </button>
            </form>
          </div>
        </div>

        {/* Mid: Update Profile Form */}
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
              <label className="form-label">Profile Alias</label>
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
                <span>Phone Number</span>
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

        {/* Right Col: Submit Feedback Module */}
        <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
          <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
            <MessageSquare size={18} className="text-purple-400" />
            Submit System Feedback
          </h3>

          {feedbackSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg">
              Feedback submitted successfully!
            </div>
          )}

          <form onSubmit={handleSendFeedback} className="space-y-4">
            
            {/* Rating Stars Selection */}
            <div className="form-group">
              <label className="form-label">Ecosystem Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 rounded hover:bg-white/5 border-none cursor-pointer"
                  >
                    <Star 
                      size={20} 
                      className={star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-600"} 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div className="form-group">
              <label className="form-label">Review Comment</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts about this SaaS gaming platform..."
                className="form-input h-24"
                required
              />
            </div>

            <button type="submit" className="w-full btn-primary py-2.5 justify-center text-xs">
              Submit Review
            </button>
          </form>

          {/* Feedback History log */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase">My Feedback History</label>
            <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
              {myFeedbacks.length === 0 ? (
                <p className="text-xs text-gray-500 italic">No feedback entries.</p>
              ) : (
                myFeedbacks.map(f => (
                  <div key={f.id} className="p-3 bg-black/20 rounded border border-white/5 text-xs space-y-1">
                    <div className="flex justify-between items-center text-[10px] text-gray-500">
                      <span>Rating: {f.rating}/5 ⭐</span>
                      <span>{new Date(f.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-300 italic">"{f.comment}"</p>
                    {f.reply && (
                      <p className="text-[10px] text-purple-400 font-bold pl-2 border-l border-purple-500/50">
                        Admin: {f.reply}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
