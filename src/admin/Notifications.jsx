import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import { useAuth } from '../context/AuthContext';
import { Bell, Send, User, Users, Info, Sparkles } from 'lucide-react';
import NotificationCard from '../components/NotificationCard';

const Notifications = () => {
  const { refreshNotifications } = useAuth();
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');
  const [recipientRole, setRecipientRole] = useState('All');
  const [specificUserId, setSpecificUserId] = useState('');
  const [usersList, setUsersList] = useState([]);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadHistory();
    setUsersList(mockDb.getUsers().filter(u => u.role !== 'Admin'));
  }, []);

  const loadHistory = () => {
    setHistory(mockDb.getNotifications());
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const payload = {
      message: message.trim(),
      recipientRole: recipientRole
    };

    if (recipientRole === 'Specific') {
      const targetUser = usersList.find(u => u.id === parseInt(specificUserId, 10));
      if (!targetUser) {
        alert("Please select a specific recipient.");
        return;
      }
      payload.recipientUser = targetUser;
    }

    mockDb.saveNotification(payload);
    loadHistory();
    refreshNotifications(); // Trigger reload in context
    
    // Reset Form
    setMessage('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Broadcast Alerts</h1>
        <p className="text-sm text-gray-400 mt-2">Publish live platform notifications, tournament updates, or critical maintenance windows.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Form panel */}
        <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
          <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
            <Bell size={20} className="text-purple-400" />
            Dispatch Notification
          </h3>

          {success && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg flex items-center gap-2">
              <Sparkles size={16} />
              <span>Broadcast sent successfully!</span>
            </div>
          )}

          <form onSubmit={handleSend} className="space-y-4">
            
            {/* Recipient Role Selection */}
            <div className="form-group">
              <label className="form-label">Recipient Group</label>
              <select
                value={recipientRole}
                onChange={(e) => setRecipientRole(e.target.value)}
                className="form-select"
              >
                <option value="All">All Registered Users</option>
                <option value="Captain">Captains Only</option>
                <option value="Player">Players Only</option>
                <option value="Specific">Specific Individual</option>
              </select>
            </div>

            {/* If Specific User */}
            {recipientRole === 'Specific' && (
              <div className="form-group animate-fade-in">
                <label className="form-label flex items-center gap-1">
                  <User size={12} />
                  <span>Choose Recipient</span>
                </label>
                <select
                  value={specificUserId}
                  onChange={(e) => setSpecificUserId(e.target.value)}
                  className="form-select"
                  required={recipientRole === 'Specific'}
                >
                  <option value="">-- Choose User --</option>
                  {usersList.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.role} - @{u.username} ({u.email})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Template Buttons */}
            <div className="space-y-2">
              <label className="form-label">Templates</label>
              <div className="flex flex-wrap gap-2">
                {[
                  "Tournament Starts Tomorrow",
                  "New Reward Available",
                  "Maintenance Notice"
                ].map(txt => (
                  <button
                    key={txt}
                    type="button"
                    onClick={() => setMessage(txt)}
                    className="px-2.5 py-1 text-[10px] bg-black/40 hover:bg-white/10 text-gray-300 rounded border border-white/5 cursor-pointer"
                  >
                    {txt}
                  </button>
                ))}
              </div>
            </div>

            {/* Text message */}
            <div className="form-group">
              <label className="form-label">Message Body</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type announcements here..."
                className="form-input h-32"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3 justify-center gap-2"
            >
              <span>Broadcast Now</span>
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Historical dispatch logs */}
        <div className="lg:col-span-2 bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <h3 className="text-xl font-bold font-display text-white">Alert Dispatch Log</h3>
            <span className="text-xs text-gray-500 font-bold">{history.length} broadcasted</span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {history.length === 0 ? (
              <p className="text-center text-gray-500 py-12">No notifications sent yet.</p>
            ) : (
              history.map(item => (
                <div key={item.id} className="relative group">
                  <NotificationCard notification={item} />
                  {item.recipientRole === 'Specific' && item.recipientUser && (
                    <div className="absolute bottom-2 right-2 text-[10px] text-purple-400 font-bold">
                      Target: @{item.recipientUser.username}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Notifications;
