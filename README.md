# ChatGPT Mobile App

A React Native mobile application that provides a ChatGPT chatbot interface using OpenAI's GPT-3.5-turbo model.

## Features

- 🤖 **AI Chat Interface**: Chat with OpenAI's GPT-3.5-turbo model
- 🔐 **Secure API Key Management**: Store and manage your OpenAI API key securely
- 💬 **Persistent Chat History**: Your conversations are saved locally on your device
- 🎨 **Dark Mode**: Beautiful dark theme for comfortable chatting
- ⚙️ **Customizable Settings**: Adjust model parameters like max tokens and temperature
- 📱 **Cross-Platform**: Works on both iOS and Android
- 🔒 **Privacy-First**: All data is stored locally, nothing is shared with OpenAI

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [React Native CLI](https://reactnative.dev/docs/environment-setup)
- [Android Studio](https://developer.android.com/studio) (for Android development)
- [Xcode](https://developer.apple.com/xcode/) (for iOS development, macOS only)
- [OpenAI API Key](https://platform.openai.com/api-keys)

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd chatgpt-mobile-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Start Metro bundler**
   ```bash
   npm start
   ```

5. **Run the app**
   ```bash
   # For Android
   npm run android
   
   # For iOS
   npm run ios
   ```

## Configuration

### Setting up your OpenAI API Key

1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Open the app and go to Settings
3. Enter your API key and tap "Save API Key"
4. Test the API key to ensure it's working

### Customizing Chat Settings

- **Max Tokens**: Control the length of AI responses (1-4000)
- **Temperature**: Adjust creativity vs. focus (0.0 = focused, 1.0 = creative)
- **Dark Mode**: Toggle between light and dark themes

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ChatBubble.tsx  # Chat message bubble component
├── screens/            # App screens
│   ├── ChatScreen.tsx  # Main chat interface
│   └── SettingsScreen.tsx # Settings and configuration
├── services/           # API and external services
│   └── openai.ts      # OpenAI API integration
└── utils/              # Utility functions
    └── storage.ts      # Local storage management
```

## Key Components

### ChatScreen
The main chat interface where users interact with the AI. Features include:
- Real-time chat with GPT-3.5-turbo
- Message history with timestamps
- Loading indicators
- Auto-scroll to latest messages

### SettingsScreen
Configuration panel for:
- OpenAI API key management
- Chat parameters (tokens, temperature)
- Theme preferences
- Data management

### OpenAIService
Handles all communication with OpenAI's API:
- Message sending and receiving
- API key validation
- Error handling and retry logic

## API Usage

The app uses OpenAI's Chat Completions API with the following default settings:
- **Model**: gpt-3.5-turbo
- **Max Tokens**: 500
- **Temperature**: 0.7
- **System Prompt**: "You are a helpful assistant. Keep your responses concise and engaging."

## Privacy & Security

- **Local Storage**: All chat messages are stored locally on your device
- **No Data Sharing**: Your conversations are never sent to OpenAI beyond the individual API requests
- **Secure API Key**: Your API key is stored securely in device storage
- **Network Security**: All API calls use HTTPS encryption

## Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Verify your API key is correct
   - Check your OpenAI account has sufficient credits
   - Ensure you have internet connectivity

2. **App Not Building**
   - Clear Metro cache: `npm start -- --reset-cache`
   - Clean and rebuild: `cd android && ./gradlew clean` or `cd ios && xcodebuild clean`

3. **Performance Issues**
   - Close other apps to free up memory
   - Restart the Metro bundler
   - Clear app data if needed

### Getting Help

If you encounter issues:
1. Check the console logs for error messages
2. Verify your React Native environment setup
3. Ensure all dependencies are properly installed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [OpenAI](https://openai.com/) for providing the GPT API
- [React Native](https://reactnative.dev/) community
- [React Navigation](https://reactnavigation.org/) for navigation
- [Vector Icons](https://github.com/oblador/react-native-vector-icons) for icons

## Support

For support and questions:
- Create an issue in this repository
- Check the React Native documentation
- Review the OpenAI API documentation

---

**Note**: This app requires an active OpenAI API key and internet connection to function. API usage is subject to OpenAI's terms of service and pricing.
