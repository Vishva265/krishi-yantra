# AgriYantra - React Native App

A smart farming application built with React Native and Expo, featuring AI-powered crop yield prediction, weather monitoring, soil health analysis, and farming recommendations.

## Features

- 🌾 **AI Crop Yield Prediction** - Get accurate yield predictions using advanced AI
- 🌤️ **Weather Monitoring** - Real-time weather updates and alerts
- 🌱 **Soil Health Analysis** - Monitor soil quality, pH levels, and nutrients
- 💡 **Smart Recommendations** - Personalized farming tips and advice
- 🌍 **Multi-language Support** - Available in English and Hindi
- 🌙 **Dark/Light Theme** - Toggle between themes for better user experience
- 📱 **Offline Mode** - Works offline with data sync when connected

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install additional required packages:**
   ```bash
   npx expo install expo-linear-gradient expo-blur
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on your device:**
   - Install the Expo Go app on your phone
   - Scan the QR code from the terminal
   - Or run on simulator: `npm run ios` or `npm run android`

## Project Structure

```
my-app/
├── app/
│   ├── modal.tsx          # Main AgriYantra app component
│   └── _layout.tsx        # App layout configuration
├── components/            # Reusable UI components
├── constants/            # App constants and themes
├── hooks/               # Custom React hooks
└── assets/              # Images and static assets
```

## Key Components

- **HomeScreen** - Dashboard with quick actions and insights
- **PredictScreen** - AI-powered crop yield prediction
- **RecommendationsScreen** - Smart farming recommendations
- **WeatherScreen** - Weather and soil health monitoring

## Technologies Used

- React Native
- Expo
- TypeScript
- Linear Gradient (expo-linear-gradient)
- Blur Effects (expo-blur)

## Development

The app is built with modern React Native patterns:
- Functional components with hooks
- TypeScript for type safety
- StyleSheet for styling
- Responsive design for different screen sizes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on both iOS and Android
5. Submit a pull request

## License

This project is licensed under the MIT License.