import React from 'react';
import { Bell, Info, ShieldAlert, Award } from 'lucide-react';

const NotificationCard = ({ notification }) => {
  const getBadgeClass = () => {
    switch (notification.recipientRole) {
      case 'All':
        return 'bg-purple-500/10 text-purple-300 border border-purple-500/20';
      case 'Captain':
        return 'bg-blue-500/10 text-blue-300 border border-blue-500/20';
      case 'Player':
        return 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20';
      default:
        return 'bg-red-500/10 text-red-300 border border-red-500/20';
    }
  };

  const formatTime = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + date.toLocaleDateString();
  };

  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all flex gap-3 items-start">
      {/* Icon */}
      <div className="p-2 rounded-lg bg-[#161B2F] border border-white/5 text-purple-400 mt-0.5">
        <Bell size={16} />
      </div>

      {/* Message and Metadata */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-4 mb-1">
          <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider ${getBadgeClass()}`}>
            {notification.recipientRole}
          </span>
          <span className="text-[10px] text-gray-500 font-medium">
            {formatTime(notification.timestamp)}
          </span>
        </div>
        <p className="text-sm text-gray-300 leading-relaxed break-words">
          {notification.message}
        </p>
      </div>
    </div>
  );
};

export default NotificationCard;
