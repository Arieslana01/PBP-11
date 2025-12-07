import AsyncStorage from '@react-native-async-storage/async-storage';

const MESSAGES_KEY = 'chat_messages';
const LAST_SYNC_KEY = 'last_sync_timestamp';
const USER_PROFILE_KEY = 'user_profile';
const PENDING_MESSAGES_KEY = 'pending_messages';

export interface StorageMessage {
  id: string;
  text: string;
  user: string;
  createdAt: number;
  imageUrl?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
}

export interface PendingMessage {
  text: string;
  imageUrl?: string;
  timestamp: number;
}

export const chatStorage = {
  // Messages
  async saveMessages(messages: StorageMessage[]): Promise<void> {
    try {
      await AsyncStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error('Error saving messages:', error);
    }
  },

  async getMessages(): Promise<StorageMessage[]> {
    try {
      const data = await AsyncStorage.getItem(MESSAGES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting messages:', error);
      return [];
    }
  },

  async clearMessages(): Promise<void> {
    try {
      await AsyncStorage.removeItem(MESSAGES_KEY);
    } catch (error) {
      console.error('Error clearing messages:', error);
    }
  },

  // Last Sync
  async setLastSync(timestamp: number): Promise<void> {
    try {
      await AsyncStorage.setItem(LAST_SYNC_KEY, timestamp.toString());
    } catch (error) {
      console.error('Error setting last sync:', error);
    }
  },

  async getLastSync(): Promise<number> {
    try {
      const data = await AsyncStorage.getItem(LAST_SYNC_KEY);
      return data ? parseInt(data, 10) : 0;
    } catch (error) {
      console.error('Error getting last sync:', error);
      return 0;
    }
  },

  // User Profile
  async saveUserProfile(profile: UserProfile): Promise<void> {
    try {
      await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.error('Error saving user profile:', error);
    }
  },

  async getUserProfile(): Promise<UserProfile | null> {
    try {
      const data = await AsyncStorage.getItem(USER_PROFILE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  },

  async clearUserProfile(): Promise<void> {
    try {
      await AsyncStorage.removeItem(USER_PROFILE_KEY);
    } catch (error) {
      console.error('Error clearing user profile:', error);
    }
  },

  // Pending Messages
  async addPendingMessage(message: PendingMessage): Promise<void> {
    try {
      const messages = await this.getPendingMessages();
      messages.push(message);
      await AsyncStorage.setItem(PENDING_MESSAGES_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error('Error adding pending message:', error);
    }
  },

  async getPendingMessages(): Promise<PendingMessage[]> {
    try {
      const data = await AsyncStorage.getItem(PENDING_MESSAGES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting pending messages:', error);
      return [];
    }
  },

  async clearPendingMessages(): Promise<void> {
    try {
      await AsyncStorage.removeItem(PENDING_MESSAGES_KEY);
    } catch (error) {
      console.error('Error clearing pending messages:', error);
    }
  },
};
