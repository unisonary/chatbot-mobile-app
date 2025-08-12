import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ChatSettings {
  apiKey: string;
  maxTokens: number;
  temperature: number;
  darkMode: boolean;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

class StorageService {
  private static instance: StorageService;
  
  private constructor() {}

  static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  // API Key management
  async saveApiKey(apiKey: string): Promise<void> {
    try {
      await AsyncStorage.setItem('openai_api_key', apiKey);
    } catch (error) {
      console.error('Error saving API key:', error);
      throw new Error('Failed to save API key');
    }
  }

  async getApiKey(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('openai_api_key');
    } catch (error) {
      console.error('Error getting API key:', error);
      return null;
    }
  }

  async removeApiKey(): Promise<void> {
    try {
      await AsyncStorage.removeItem('openai_api_key');
    } catch (error) {
      console.error('Error removing API key:', error);
      throw new Error('Failed to remove API key');
    }
  }

  // Chat messages management
  async saveMessages(messages: ChatMessage[]): Promise<void> {
    try {
      const serializedMessages = messages.map(msg => ({
        ...msg,
        timestamp: msg.timestamp.toISOString(),
      }));
      await AsyncStorage.setItem('chat_messages', JSON.stringify(serializedMessages));
    } catch (error) {
      console.error('Error saving messages:', error);
      throw new Error('Failed to save messages');
    }
  }

  async getMessages(): Promise<ChatMessage[]> {
    try {
      const messagesJson = await AsyncStorage.getItem('chat_messages');
      if (!messagesJson) return [];

      const messages = JSON.parse(messagesJson);
      return messages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    } catch (error) {
      console.error('Error getting messages:', error);
      return [];
    }
  }

  async clearMessages(): Promise<void> {
    try {
      await AsyncStorage.removeItem('chat_messages');
    } catch (error) {
      console.error('Error clearing messages:', error);
      throw new Error('Failed to clear messages');
    }
  }

  // Settings management
  async saveSettings(settings: Partial<ChatSettings>): Promise<void> {
    try {
      const currentSettings = await this.getSettings();
      const updatedSettings = { ...currentSettings, ...settings };
      
      await AsyncStorage.setItem('chat_settings', JSON.stringify(updatedSettings));
    } catch (error) {
      console.error('Error saving settings:', error);
      throw new Error('Failed to save settings');
    }
  }

  async getSettings(): Promise<ChatSettings> {
    try {
      const settingsJson = await AsyncStorage.getItem('chat_settings');
      if (!settingsJson) {
        return {
          apiKey: '',
          maxTokens: 500,
          temperature: 0.7,
          darkMode: true,
        };
      }

      return JSON.parse(settingsJson);
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        apiKey: '',
        maxTokens: 500,
        temperature: 0.7,
        darkMode: true,
      };
    }
  }

  // Utility methods
  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing all data:', error);
      throw new Error('Failed to clear all data');
    }
  }

  async getStorageSize(): Promise<number> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      let totalSize = 0;
      
      for (const key of keys) {
        const value = await AsyncStorage.getItem(key);
        if (value) {
          totalSize += new Blob([value]).size;
        }
      }
      
      return totalSize;
    } catch (error) {
      console.error('Error calculating storage size:', error);
      return 0;
    }
  }
}

export default StorageService.getInstance();
