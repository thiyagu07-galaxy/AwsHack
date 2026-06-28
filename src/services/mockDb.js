// GAMEVERSE Mock Database Service using LocalStorage
// This manages mock data to make the frontend fully dynamic and functional.

const DEFAULT_USERS = [
  {
    id: 1,
    username: "Admin_Zero",
    email: "admin@gameverse.com",
    phone: "1234567890",
    password: "admin",
    role: "Admin",
    profilePicture: "https://api.dicebear.com/7.x/bottts/svg?seed=admin"
  },
  {
    id: 2,
    username: "Capt_Viper",
    email: "captain1@gameverse.com",
    phone: "9876543210",
    password: "password",
    role: "Captain",
    profilePicture: "https://api.dicebear.com/7.x/pixel-art/svg?seed=viper",
    teamName: "Apex Predators",
    gameSpecialization: "BGMI"
  },
  {
    id: 3,
    username: "Capt_Ghost",
    email: "captain2@gameverse.com",
    phone: "8765432109",
    password: "password",
    role: "Captain",
    profilePicture: "https://api.dicebear.com/7.x/pixel-art/svg?seed=ghost",
    teamName: "Frostbite Gaming",
    gameSpecialization: "Valorant"
  },
  {
    id: 4,
    username: "Sniper_Elite",
    email: "player1@gameverse.com",
    phone: "7654321098",
    password: "password",
    role: "Player",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=sniper",
    teamName: "Apex Predators"
  },
  {
    id: 5,
    username: "Neo_Phoenix",
    email: "player2@gameverse.com",
    phone: "6543210987",
    password: "password",
    role: "Player",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=neo",
    teamName: ""
  },
  {
    id: 6,
    username: "Shadow_Rider",
    email: "player3@gameverse.com",
    phone: "5432109876",
    password: "password",
    role: "Player",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=shadow",
    teamName: ""
  }
];

const DEFAULT_GAMES = [
  {
    id: 1,
    name: "BGMI",
    description: "Battlegrounds Mobile India - The ultimate battle royale mobile game.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
    rules: "1. No emulator play. 2. Map rotation: Erangel, Miramar, Sanhok. 3. 4-man squads only. 4. Hacks will result in a permanent ban.",
    maxPlayers: 100
  },
  {
    id: 2,
    name: "Free Fire",
    description: "Garena Free Fire - Fast-paced 10-minute survival shooter game.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop",
    rules: "1. Mobile devices only. 2. Mode: Battle Royale Squad. 3. Standard character abilities active. 4. Red-zone exploits banned.",
    maxPlayers: 50
  },
  {
    id: 3,
    name: "Valorant",
    description: "5v5 character-based tactical shooter where precise gunplay meets unique agent abilities.",
    image: "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=600&auto=format&fit=crop",
    rules: "1. PC play only. 2. Map pick/ban: Competitive pool. 3. First to 13 rounds wins. 4. Standard esports rules apply.",
    maxPlayers: 10
  },
  {
    id: 4,
    name: "COD Mobile",
    description: "Call of Duty Mobile - Classic Multiplayer maps and Battle Royale.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop",
    rules: "1. Mobile or Gameloop emulator (if matched). 2. Call of Duty World League ruleset. 3. Standard loadouts only.",
    maxPlayers: 10
  },
  {
    id: 5,
    name: "FIFA 24",
    description: "EA Sports FC 24 - Experience the World's Game in stunning detail.",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop",
    rules: "1. 1v1 Kickoff mode. 2. Half length: 6 minutes. 3. Tactical defending required. 4. Standard club/international rosters.",
    maxPlayers: 2
  }
];

const DEFAULT_TEAMS = [
  {
    id: 1,
    name: "Apex Predators",
    captainId: 2, // Capt_Viper
    captainName: "Capt_Viper",
    gameSpecialization: "BGMI",
    wins: 25,
    losses: 5,
    points: 750
  },
  {
    id: 2,
    name: "Frostbite Gaming",
    captainId: 3, // Capt_Ghost
    captainName: "Capt_Ghost",
    gameSpecialization: "Valorant",
    wins: 18,
    losses: 12,
    points: 540
  }
];

const DEFAULT_REQUESTS = [
  {
    id: 1,
    playerId: 5, // Neo_Phoenix
    playerName: "Neo_Phoenix",
    playerEmail: "player2@gameverse.com",
    teamId: 1, // Apex Predators
    status: "Pending"
  }
];

const DEFAULT_REWARDS = [
  {
    id: 1,
    type: "Champion Trophy",
    criteria: "Top 1",
    name: "Gameverse Pro Season 1 Winner",
    value: "🏆 Gold Trophy + $500",
    userId: 2, // Distributed to Captain / Team
    username: "Capt_Viper"
  },
  {
    id: 2,
    type: "Coins",
    criteria: "Most Wins",
    name: "MVP Performance Bonus",
    value: "🪙 5000 Coins",
    userId: 4, // Sniper_Elite
    username: "Sniper_Elite"
  },
  {
    id: 3,
    type: "Badges",
    criteria: "Highest Score",
    name: "Sharpshooter Badge",
    value: "🎯 Marksman Elite",
    userId: 4,
    username: "Sniper_Elite"
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 1,
    message: "Welcome to GAMEVERSE! Season 1 Tournaments are officially open.",
    recipientRole: "All",
    timestamp: "2026-06-25T10:00:00"
  },
  {
    id: 2,
    message: "New MVP rewards added to the player portal check it out!",
    recipientRole: "Player",
    timestamp: "2026-06-25T11:30:00"
  },
  {
    id: 3,
    message: "Captain dashboard update: Team request workflow has been improved.",
    recipientRole: "Captain",
    timestamp: "2026-06-25T12:00:00"
  }
];

const DEFAULT_FEEDBACK = [
  {
    id: 1,
    playerName: "Sniper_Elite",
    rating: 5,
    comment: "The UI design is absolutely gorgeous. Love the dark cyberpunk aesthetic!",
    date: "2026-06-25T09:15:00",
    reply: "Thank you Sniper! We are constantly working on visual excellence."
  },
  {
    id: 2,
    playerName: "Neo_Phoenix",
    rating: 4,
    comment: "Looking forward to team tournament matchmaking implementation. Great flow!",
    date: "2026-06-25T11:45:00",
    reply: ""
  }
];

// Initialize localStorage
const initKey = (key, defaultVal) => {
  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, JSON.stringify(defaultVal));
  }
};

export const initDb = () => {
  initKey("gv_users", DEFAULT_USERS);
  initKey("gv_games", DEFAULT_GAMES);
  initKey("gv_teams", DEFAULT_TEAMS);
  initKey("gv_requests", DEFAULT_REQUESTS);
  initKey("gv_rewards", DEFAULT_REWARDS);
  initKey("gv_notifications", DEFAULT_NOTIFICATIONS);
  initKey("gv_feedback", DEFAULT_FEEDBACK);
};

// Database Getters and Setters
export const getDbData = (key) => {
  initDb();
  return JSON.parse(localStorage.getItem(key));
};

export const setDbData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Specific services
export const mockDb = {
  // Users
  getUsers: () => getDbData("gv_users"),
  saveUser: (user) => {
    const users = getDbData("gv_users");
    if (user.id) {
      const idx = users.findIndex(u => u.id === user.id);
      users[idx] = user;
    } else {
      user.id = Date.now();
      user.profilePicture = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${user.username}`;
      users.push(user);
    }
    setDbData("gv_users", users);
    return user;
  },
  deleteUser: (id) => {
    const users = getDbData("gv_users").filter(u => u.id !== id);
    setDbData("gv_users", users);
  },

  // Games
  getGames: () => getDbData("gv_games"),
  saveGame: (game) => {
    const games = getDbData("gv_games");
    if (game.id) {
      const idx = games.findIndex(g => g.id === game.id);
      games[idx] = game;
    } else {
      game.id = Date.now();
      games.push(game);
    }
    setDbData("gv_games", games);
    return game;
  },
  deleteGame: (id) => {
    const games = getDbData("gv_games").filter(g => g.id !== id);
    setDbData("gv_games", games);
  },

  // Teams
  getTeams: () => getDbData("gv_teams"),
  saveTeam: (team) => {
    const teams = getDbData("gv_teams");
    if (team.id) {
      const idx = teams.findIndex(t => t.id === team.id);
      teams[idx] = team;
    } else {
      team.id = Date.now();
      teams.push(team);
    }
    setDbData("gv_teams", teams);
    return team;
  },

  // Requests
  getRequests: () => getDbData("gv_requests"),
  saveRequest: (req) => {
    const requests = getDbData("gv_requests");
    if (req.id) {
      const idx = requests.findIndex(r => r.id === req.id);
      requests[idx] = req;
    } else {
      req.id = Date.now();
      requests.push(req);
    }
    setDbData("gv_requests", requests);
    return req;
  },

  // Rewards
  getRewards: () => getDbData("gv_rewards"),
  saveReward: (reward) => {
    const rewards = getDbData("gv_rewards");
    reward.id = Date.now();
    rewards.push(reward);
    setDbData("gv_rewards", rewards);
    return reward;
  },

  // Notifications
  getNotifications: () => getDbData("gv_notifications"),
  saveNotification: (notification) => {
    const notifications = getDbData("gv_notifications");
    notification.id = Date.now();
    notification.timestamp = new Date().toISOString();
    notifications.unshift(notification); // Newest first
    setDbData("gv_notifications", notifications);
    return notification;
  },

  // Feedback
  getFeedback: () => getDbData("gv_feedback"),
  saveFeedback: (fb) => {
    const feedback = getDbData("gv_feedback");
    if (fb.id) {
      const idx = feedback.findIndex(f => f.id === fb.id);
      feedback[idx] = fb;
    } else {
      fb.id = Date.now();
      fb.date = new Date().toISOString();
      fb.reply = "";
      feedback.push(fb);
    }
    setDbData("gv_feedback", feedback);
    return fb;
  },
  deleteFeedback: (id) => {
    const feedback = getDbData("gv_feedback").filter(f => f.id !== id);
    setDbData("gv_feedback", feedback);
  }
};
