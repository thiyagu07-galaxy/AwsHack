import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Trophy, LogOut, Layout } from 'lucide-react';

const Navbar = ({ currentView, setView, onNavigateToSection }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setView('home');
  };

  const getDashboardLabel = () => {
    if (!user) return '';
    return `${user.role} Panel`;
  };

  const getDashboardView = () => {
    if (!user) return 'home';
    return user.role.toLowerCase();
  };

  return (
    <nav className="glass-nav">
      {/* Neon Brand Logo with 3D hover */}
      <div 
        className="logo-3d flex items-center gap-2 cursor-pointer"
        onClick={() => setView('home')}
      >
        <Trophy size={24} className="text-[#00f2fe]" style={{ filter: 'drop-shadow(0 0 8px rgba(0, 242, 254, 0.6))' }} />
        <span className="font-display font-extrabold text-2xl tracking-wider text-white" style={{
          textShadow: '0 0 10px rgba(0, 242, 254, 0.4), 0 0 20px rgba(0, 242, 254, 0.15)',
          animation: 'glitchText 6s ease-in-out infinite'
        }}>
          GAMEVERSE
        </span>
      </div>

      {/* Nav Links - Animated underline for Home Page */}
      {currentView === 'home' && (
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Home', section: 'hero' },
            { label: 'Tournaments', section: 'live-tournaments' },
            { label: 'Leaderboard', section: 'leaderboard' },
            { label: 'Games', section: 'featured-games' },
            { label: 'About', section: 'about' }
          ].map(item => (
            <button 
              key={item.section}
              onClick={() => onNavigateToSection(item.section)} 
              className="nav-link-futuristic text-sm font-medium text-gray-300 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {currentView !== 'home' && (
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => setView('home')} 
            className="nav-link-futuristic text-sm font-medium text-gray-300 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
          >
            Return Home
          </button>
        </div>
      )}

      {/* Auth Control Buttons */}
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 holo-shine" style={{ background: 'rgba(255, 255, 255, 0.04)' }}>
              <img 
                src={user.profilePicture} 
                alt={user.username} 
                className="w-5 h-5 rounded-full bg-white/10" 
              />
              <span className="text-xs font-semibold text-gray-300">{user.username}</span>
            </div>
            
            {currentView !== getDashboardView() ? (
              <button 
                onClick={() => setView(getDashboardView())}
                className="btn-primary py-2 px-4 text-sm flex items-center gap-1.5"
              >
                <Layout size={16} />
                <span>Dashboard</span>
              </button>
            ) : (
              <button 
                onClick={() => setView('home')}
                className="btn-secondary py-2 px-4 text-sm flex items-center gap-1.5"
              >
                <span>Home</span>
              </button>
            )}

            <button 
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-400 transition-colors bg-transparent border-none cursor-pointer"
              title="Logout"
              style={{ transition: 'all 0.3s ease' }}
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setView('login')}
              className="btn-nav-login"
            >
              Login
            </button>
            <button 
              onClick={() => setView('register')}
              className="btn-nav-join"
            >
              Join
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
