import { mockDb } from './mockDb';

export const gameService = {
  getGames: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDb.getGames());
      }, 300);
    });
  },

  createGame: async (game) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDb.saveGame(game));
      }, 300);
    });
  },

  updateGame: async (game) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDb.saveGame(game));
      }, 300);
    });
  },

  deleteGame: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockDb.deleteGame(id);
        resolve(true);
      }, 300);
    });
  }
};
