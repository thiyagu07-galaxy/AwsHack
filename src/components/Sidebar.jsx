import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, Users, Gamepad2, Bell, Award, 
  MessageSquare, User, LogOut, ChevronLeft, ChevronRight, Zap, Shield, Crosshair
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, role, isCollapsed, setIsCollapsed }) => {
  const { user, logout } = useAuth();

  const getRoleConfig = () => {
    switch (role) {
      case 'Admin':
        return { icon: <Zap size={14} />, title: 'ADMIN COMMAND', color: '#00f2fe', gradient: 'linear-gradient(135deg, rgba(0, 242, 254, 0.12), rgba(124, 58, 237, 0.06))' };
      case 'Captain':
        return { icon: <Shield size={14} />, title: 'CAPTAIN OPS', color: '#a78bfa', gradient: 'linear-gradient(135deg, rgba(167, 139, 250, 0.12), rgba(0, 242, 254, 0.04))' };
      case 'Player':
        return { icon: <Crosshair size={14} />, title: 'PLAYER HUB', color: '#34d399', gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.1), rgba(124, 58, 237, 0.05))' };
      default:
        return { icon: <Zap size={14} />, title: 'NAVIGATION', color: '#a78bfa', gradient: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08), rgba(0, 242, 254, 0.04))' };
    }
  };

  const TrophyIcon = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a6 6 0 0 1 6 6v3.5c0 1.62-1.03 2.92-2.5 3.5h-7C7.03 14.42 6 13.12 6 11.5V8a6 6 0 0 1 6-6Z"/></svg>
  );

  const getMenuItems = () => {
    switch (role) {
      case 'Admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { id: 'players', label: 'Players', icon: <Users size={20} /> },
          { id: 'games', label: 'Games', icon: <Gamepad2 size={20} /> },
          { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
          { id: 'rewards', label: 'Rewards', icon: <Award size={20} /> },
          { id: 'feedback', label: 'Feedback', icon: <MessageSquare size={20} /> },
          { id: 'profile', label: 'Profile', icon: <User size={20} /> },
        ];
      case 'Captain':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { id: 'ranks', label: 'Ranks', icon: <TrophyIcon size={20} /> },
          { id: 'teams', label: 'Teams', icon: <Users size={20} /> },
          { id: 'rewards', label: 'Rewards', icon: <Award size={20} /> },
          { id: 'profile', label: 'Profile', icon: <User size={20} /> },
        ];
      case 'Player':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { id: 'ranks', label: 'Ranks', icon: <TrophyIcon size={20} /> },
          { id: 'games', label: 'Games', icon: <Gamepad2 size={20} /> },
          { id: 'teams', label: 'Teams', icon: <Users size={20} /> },
          { id: 'rewards', label: 'Rewards', icon: <Award size={20} /> },
          { id: 'profile', label: 'Profile', icon: <User size={20} /> },
        ];
      default:
        return [];
    }
  };

  const roleConfig = getRoleConfig();
  const menuItems = getMenuItems();

  return (
    <aside 
      className="fixed left-0 top-[72px] bottom-0 z-40 border-r border-white/5 transition-all duration-300 flex flex-col justify-between scan-line-overlay"
      style={{ 
        width: isCollapsed ? '80px' : '260px',
        background: 'linear-gradient(180deg, #111827 0%, #0d1117 100%)',
        boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3)'
      }}
    >
      {/* Sidebar Top / Toggle */}
      <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden py-4">
        
        {/* Futuristic Role Header */}
        {!isCollapsed ? (
          <div className="sidebar-header-futuristic" style={{ background: roleConfig.gradient }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="header-icon" style={{ color: roleConfig.color, filter: `drop-shadow(0 0 6px ${roleConfig.color}80)` }}>
                  {roleConfig.icon}
                </span>
                <span className="header-title">{roleConfig.title}</span>
              </div>
              <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer border-none"
              >
                <ChevronLeft size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center px-2 mb-4">
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer border-none"
              style={{ background: roleConfig.gradient }}
              title={roleConfig.title}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* Menu Items with Futuristic Styling */}
        <nav className="flex-1 px-3 space-y-1">
          {menuItems.map((item, index) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`menu-item-futuristic w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold transition-all cursor-pointer border-none ${
                  isActive 
                    ? 'active text-white' 
                    : 'text-gray-400 hover:text-white'
                } ${isCollapsed ? 'justify-center' : ''}`}
                title={item.label}
                style={{ 
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <span style={isActive ? { 
                  filter: `drop-shadow(0 0 6px ${roleConfig.color}80)`,
                  color: roleConfig.color 
                } : {}}>
                  {item.icon}
                </span>
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer: Profile & Logout */}
      <div className="p-3 border-t border-white/5" style={{ background: 'rgba(5, 8, 22, 0.6)' }}>
        {/* Profile Card with Glassmorphism */}
        {!isCollapsed ? (
          <div className="profile-glass flex items-center gap-3 p-2.5 mb-2">
            <img 
              src={user?.profilePicture} 
              alt="avatar" 
              className="w-10 h-10 rounded-full" 
              style={{ border: `2px solid ${roleConfig.color}50`, boxShadow: `0 0 10px ${roleConfig.color}20` }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.username}</p>
              <p className="text-xs font-semibold uppercase" style={{ color: roleConfig.color, letterSpacing: '0.08em' }}>{user?.role}</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center mb-2" title={`${user?.username} (${user?.role})`}>
            <img 
              src={user?.profilePicture} 
              alt="avatar" 
              className="w-10 h-10 rounded-full" 
              style={{ border: `2px solid ${roleConfig.color}50` }}
            />
          </div>
        )}

        {/* Logout Button */}
        <button
          onClick={logout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-gray-400 hover:text-red-400 transition-all cursor-pointer border-none ${
            isCollapsed ? 'justify-center' : ''
          }`}
          style={{ transition: 'all 0.3s ease' }}
          title="Logout"
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.08)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <LogOut size={20} />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
