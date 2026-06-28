import { mockDb } from './mockDb';

export const rewardService = {
  getRewards: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDb.getRewards());
      }, 300);
    });
  },

  distributeReward: async (reward) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDb.saveReward(reward));
      }, 300);
    });
  }
};
