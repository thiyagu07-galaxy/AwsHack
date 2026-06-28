import { mockDb } from './mockDb';

export const notificationService = {
  getNotifications: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDb.getNotifications());
      }, 300);
    });
  },

  sendNotification: async (notification) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDb.saveNotification(notification));
      }, 300);
    });
  }
};
