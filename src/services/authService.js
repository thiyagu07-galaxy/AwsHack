import { mockDb } from './mockDb';

export const authService = {
  login: async (email, password, role) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = mockDb.getUsers();
        const user = users.find(u => u.email === email && u.role === role);
        
        if (!user) {
          reject(new Error(`No user found with role ${role} and email ${email}.`));
          return;
        }
        
        if (user.password !== password) {
          reject(new Error("Incorrect password. Please try again."));
          return;
        }
        
        // Save current user session
        localStorage.setItem("gv_session", JSON.stringify(user));
        resolve(user);
      }, 500);
    });
  },

  register: async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = mockDb.getUsers();
        const exists = users.some(u => u.email === userData.email || u.username === userData.username);
        
        if (exists) {
          reject(new Error("Username or Email already registered."));
          return;
        }

        const newUser = {
          ...userData,
          profilePicture: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${userData.username}`
        };

        const savedUser = mockDb.saveUser(newUser);

        // If captain, automatically create team in mock db
        if (savedUser.role === "Captain" && savedUser.teamName) {
          mockDb.saveTeam({
            name: savedUser.teamName,
            captainId: savedUser.id,
            captainName: savedUser.username,
            gameSpecialization: savedUser.gameSpecialization || "All Games",
            wins: 0,
            losses: 0,
            points: 0
          });
        }

        resolve(savedUser);
      }, 500);
    });
  },

  getCurrentUser: () => {
    const session = localStorage.getItem("gv_session");
    return session ? JSON.parse(session) : null;
  },

  updateCurrentUser: (updatedUser) => {
    localStorage.setItem("gv_session", JSON.stringify(updatedUser));
    mockDb.saveUser(updatedUser);
  },

  logout: () => {
    localStorage.removeItem("gv_session");
  }
};
