import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// Admin Subpages
import AdminDashboard from './admin/Dashboard';
import AdminPlayers from './admin/Players';
import AdminGames from './admin/Games';
import AdminNotifications from './admin/Notifications';
import AdminRewards from './admin/Rewards';
import AdminFeedback from './admin/Feedback';
import AdminProfile from './admin/Profile';

// Captain Subpages
import CaptainDashboard from './captain/Dashboard';
import CaptainRanks from './captain/Ranks';
import CaptainTeams from './captain/Teams';
import CaptainRewards from './captain/Rewards';
import CaptainProfile from './captain/Profile';

// Player Subpages
import PlayerDashboard from './player/Dashboard';
import PlayerRanks from './player/Ranks';
import PlayerGames from './player/Games';
import PlayerTeams from './player/Teams';
import PlayerRewards from './player/Rewards';
import PlayerProfile from './player/Profile';

import { initDb } from './services/mockDb';

function AppContent() {
  const { user } = useAuth();
  const [view, setView] = useState('home');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  // Dashboard tab states
  const [adminTab, setAdminTab] = useState('dashboard');
  const [captainTab, setCaptainTab] = useState('dashboard');
  const [playerTab, setPlayerTab] = useState('dashboard');

  // Triggered on first boot to populate DB
  useEffect(() => {
    initDb();
    
    // Auto-detect view on reload if user session is active
    const session = localStorage.getItem("gv_session");
    if (session) {
      const u = JSON.parse(session);
      setView(u.role.toLowerCase());
    }
  }, []);

  // Smooth scroll helper for Home page anchor sections
  const handleNavigateToSection = (sectionId) => {
    setView('home');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Main page content switcher
  const renderMainContent = () => {
    switch (view) {
      case 'home':
        return <Home setView={setView} />;
      case 'login':
        return <Login setView={setView} />;
      case 'register':
        return <Register setView={setView} />;
      
      // Admin Panel Router
      case 'admin':
        if (!user || user.role !== 'Admin') return <Home setView={setView} />;
        return (
          <div className="dashboard-layout">
            <Sidebar 
              activeTab={adminTab} 
              setActiveTab={setAdminTab} 
              role="Admin" 
              isCollapsed={isSidebarCollapsed} 
              setIsCollapsed={setIsSidebarCollapsed} 
            />
            <main className={`main-content ${isSidebarCollapsed ? 'collapsed' : ''}`}>
              {adminTab === 'dashboard' && <AdminDashboard />}
              {adminTab === 'players' && <AdminPlayers />}
              {adminTab === 'games' && <AdminGames />}
              {adminTab === 'notifications' && <AdminNotifications />}
              {adminTab === 'rewards' && <AdminRewards />}
              {adminTab === 'feedback' && <AdminFeedback />}
              {adminTab === 'profile' && <AdminProfile />}
            </main>
          </div>
        );

      // Captain Panel Router
      case 'captain':
        if (!user || user.role !== 'Captain') return <Home setView={setView} />;
        return (
          <div className="dashboard-layout">
            <Sidebar 
              activeTab={captainTab} 
              setActiveTab={setCaptainTab} 
              role="Captain" 
              isCollapsed={isSidebarCollapsed} 
              setIsCollapsed={setIsSidebarCollapsed} 
            />
            <main className={`main-content ${isSidebarCollapsed ? 'collapsed' : ''}`}>
              {captainTab === 'dashboard' && <CaptainDashboard setActiveTab={setCaptainTab} />}
              {captainTab === 'ranks' && <CaptainRanks />}
              {captainTab === 'teams' && <CaptainTeams />}
              {captainTab === 'rewards' && <CaptainRewards />}
              {captainTab === 'profile' && <CaptainProfile />}
            </main>
          </div>
        );

      // Player Panel Router
      case 'player':
        if (!user || user.role !== 'Player') return <Home setView={setView} />;
        return (
          <div className="dashboard-layout">
            <Sidebar 
              activeTab={playerTab} 
              setActiveTab={setPlayerTab} 
              role="Player" 
              isCollapsed={isSidebarCollapsed} 
              setIsCollapsed={setIsSidebarCollapsed} 
            />
            <main className={`main-content ${isSidebarCollapsed ? 'collapsed' : ''}`}>
              {playerTab === 'dashboard' && <PlayerDashboard />}
              {playerTab === 'ranks' && <PlayerRanks />}
              {playerTab === 'games' && <PlayerGames />}
              {playerTab === 'teams' && <PlayerTeams />}
              {playerTab === 'rewards' && <PlayerRewards />}
              {playerTab === 'profile' && <PlayerProfile />}
            </main>
          </div>
        );

      default:
        return <Home setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar 
        currentView={view} 
        setView={setView} 
        onNavigateToSection={handleNavigateToSection} 
      />
      <div className="flex-1">
        {renderMainContent()}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
