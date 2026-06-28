import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/authService';
import { mockDb } from '../services/mockDb';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dbNotifications, setDbNotifications] = useState([]);

  useEffect(() => {
    // Check for existing session
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
    
    // Load initial db notifications
    setDbNotifications(mockDb.getNotifications());
  }, []);

  const login = async (email, password, role) => {
    setLoading(true);
    try {
      const loggedUser = await authService.login(email, password, role);
      setUser(loggedUser);
      return loggedUser;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const newUser = await authService.register(userData);
      return newUser;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const refreshUser = () => {
    const updated = authService.getCurrentUser();
    // Also pull from list of users to ensure fresh updates
    if (updated) {
      const latest = mockDb.getUsers().find(u => u.id === updated.id);
      if (latest) {
        authService.updateCurrentUser(latest);
        setUser(latest);
        return latest;
      }
    }
    setUser(updated);
    return updated;
  };

  const refreshNotifications = () => {
    const list = mockDb.getNotifications();
    setDbNotifications(list);
  };

  // Get active notifications relevant to the logged-in user role
  const getUserNotifications = () => {
    if (!user) return [];
    return dbNotifications.filter(n => {
      if (n.recipientRole === "All") return true;
      if (n.recipientRole === "Captain" && user.role === "Captain") return true;
      if (n.recipientRole === "Player" && user.role === "Player") return true;
      if (n.recipientRole === "Specific" && n.recipientUser?.id === user.id) return true;
      return false;
    });
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      refreshUser,
      notifications: getUserNotifications(),
      refreshNotifications
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
