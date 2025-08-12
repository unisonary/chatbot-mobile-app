import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SettingsScreen: React.FC = () => {
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [maxTokens, setMaxTokens] = useState('500');
  const [temperature, setTemperature] = useState('0.7');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedApiKey = await AsyncStorage.getItem('openai_api_key');
      const savedDarkMode = await AsyncStorage.getItem('dark_mode');
      const savedMaxTokens = await AsyncStorage.getItem('max_tokens');
      const savedTemperature = await AsyncStorage.getItem('temperature');

      if (savedApiKey) setApiKey(savedApiKey);
      if (savedDarkMode !== null) setDarkMode(JSON.parse(savedDarkMode));
      if (savedMaxTokens) setMaxTokens(savedMaxTokens);
      if (savedTemperature) setTemperature(savedTemperature);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveApiKey = async () => {
    if (!apiKey.trim()) {
      Alert.alert('Error', 'Please enter a valid API key.');
      return;
    }

    try {
      await AsyncStorage.setItem('openai_api_key', apiKey.trim());
      Alert.alert('Success', 'API key saved successfully!');
    } catch (error) {
      console.error('Error saving API key:', error);
      Alert.alert('Error', 'Failed to save API key.');
    }
  };

  const saveSettings = async () => {
    try {
      await AsyncStorage.setItem('dark_mode', JSON.stringify(darkMode));
      await AsyncStorage.setItem('max_tokens', maxTokens);
      await AsyncStorage.setItem('temperature', temperature);
      Alert.alert('Success', 'Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      Alert.alert('Error', 'Failed to save settings.');
    }
  };

  const clearApiKey = () => {
    Alert.alert(
      'Clear API Key',
      'Are you sure you want to clear your API key? You will need to enter it again to use the chat.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            setApiKey('');
            await AsyncStorage.removeItem('openai_api_key');
          },
        },
      ]
    );
  };

  const testApiKey = async () => {
    if (!apiKey.trim()) {
      Alert.alert('Error', 'Please enter an API key first.');
      return;
    }

    try {
      const response = await fetch('https://api.openai.com/v1/models', {
        headers: {
          'Authorization': `Bearer ${apiKey.trim()}`,
        },
      });

      if (response.ok) {
        Alert.alert('Success', 'API key is valid! You can now use the chat.');
      } else {
        Alert.alert('Error', 'Invalid API key. Please check and try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to test API key. Please check your internet connection.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>OpenAI API Configuration</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>API Key</Text>
          <View style={styles.apiKeyContainer}>
            <TextInput
              style={styles.textInput}
              value={apiKey}
              onChangeText={setApiKey}
              placeholder="Enter your OpenAI API key"
              placeholderTextColor="#999"
              secureTextEntry={!showApiKey}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowApiKey(!showApiKey)}>
              <Icon name={showApiKey ? 'visibility' : 'visibility-off'} size={24} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.helperText}>
            Get your API key from{' '}
            <Text style={styles.link}>https://platform.openai.com/api-keys</Text>
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.saveButton} onPress={saveApiKey}>
            <Text style={styles.buttonText}>Save API Key</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.testButton} onPress={testApiKey}>
            <Text style={styles.buttonText}>Test API Key</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.clearButton} onPress={clearApiKey}>
            <Text style={styles.buttonText}>Clear API Key</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Chat Settings</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Max Tokens</Text>
          <TextInput
            style={styles.textInput}
            value={maxTokens}
            onChangeText={setMaxTokens}
            placeholder="500"
            placeholderTextColor="#999"
            keyboardType="numeric"
          />
          <Text style={styles.helperText}>
            Maximum number of tokens in the response (1-4000)
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Temperature</Text>
          <TextInput
            style={styles.textInput}
            value={temperature}
            onChangeText={setTemperature}
            placeholder="0.7"
            placeholderTextColor="#999"
            keyboardType="numeric"
          />
          <Text style={styles.helperText}>
            Controls randomness (0.0 = focused, 1.0 = creative)
          </Text>
        </View>

        <View style={styles.switchContainer}>
          <Text style={styles.label}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={darkMode ? '#007AFF' : '#f4f3f4'}
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={saveSettings}>
          <Text style={styles.buttonText}>Save Settings</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>
          This app uses OpenAI's GPT-3.5-turbo model to provide intelligent chat responses.
          Your conversations are stored locally on your device and are not shared with OpenAI.
        </Text>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#3a3a3a',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
  },
  apiKeyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeButton: {
    position: 'absolute',
    right: 12,
    padding: 4,
  },
  helperText: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 10,
    flex: 1,
    marginRight: 5,
  },
  testButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 10,
    flex: 1,
    marginHorizontal: 5,
  },
  clearButton: {
    backgroundColor: '#dc3545',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 10,
    flex: 1,
    marginLeft: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  aboutText: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
    marginBottom: 10,
  },
  versionText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default SettingsScreen;
