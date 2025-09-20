import React, { useState, useEffect } from 'react';
import {
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { HomeScreen } from './screens/HomeScreen';
import { PredictScreen } from './screens/PredictScreen';
import { RecommendationsScreen } from './screens/RecommendationsScreen';
import { WeatherScreen } from './screens/WeatherScreen';
import { Languages, FormData, PredictionResult } from './types';

const AgriYantraApp = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [language, setLanguage] = useState('English');
  const [formData, setFormData] = useState<FormData>({
    cropType: '',
    location: '',
    soilPH: '',
    pastYield: ''
  });
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const languages: Languages = {
    English: {
      greeting: 'Hello, Farmer!',
      tagline: 'Smart farming starts here',
      predictYield: 'Predict Yield',
      weatherUpdate: 'Weather',
      soilHealth: 'Soil Health',
      recommendations: 'Tips',
      cropType: 'Select Crop Type',
      location: 'Your Location',
      soilPH: 'Soil pH Level',
      pastYield: 'Previous Yield (Q/Ha)',
      predict: 'GET PREDICTION',
      result: 'Your Prediction',
      confidence: 'Accuracy',
      irrigation: 'Irrigation',
      fertilization: 'Fertilization',
      pestControl: 'Pest Control',
      temperature: 'Temperature',
      rainfall: 'Rainfall',
      humidity: 'Humidity',
      fertility: 'Soil Quality',
      moisture: 'Moisture',
      offlineMode: 'Working Offline - Will sync when connected'
    },
    Hindi: {
      greeting: 'नमस्ते किसान भाई!',
      tagline: 'स्मार्ट खेती यहाँ से शुरू',
      predictYield: 'उत्पादन भविष्यवाणी',
      weatherUpdate: 'मौसम',
      soilHealth: 'मिट्टी स्वास्थ्य',
      recommendations: 'सुझाव',
      cropType: 'फसल चुनें',
      location: 'आपका स्थान',
      soilPH: 'मिट्टी पीएच',
      pastYield: 'पिछली उत्पादन',
      predict: 'भविष्यवाणी पाएं',
      result: 'आपकी भविष्यवाणी',
      confidence: 'सटीकता',
      irrigation: 'सिंचाई',
      fertilization: 'उर्वरक',
      pestControl: 'कीट नियंत्रण',
      temperature: 'तापमान',
      rainfall: 'बारिश',
      humidity: 'नमी',
      fertility: 'मिट्टी गुणवत्ता',
      moisture: 'नमी',
      offlineMode: 'ऑफलाइन कार्य - कनेक्शन पर सिंक होगा'
    }
  };

  const t = languages[language as keyof Languages];

  // Navigation handlers
  const handleNavigateToPredict = () => setCurrentScreen('predict');
  const handleNavigateToWeather = () => setCurrentScreen('weather');
  const handleNavigateToRecommendations = () => setCurrentScreen('recommendations');
  const handleNavigateToHome = () => setCurrentScreen('home');

  // Form data handler
  const handleFormDataChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Prediction handler
  const handlePredict = () => {
    setPredictionResult({
      yield: Math.floor(Math.random() * 50) + 30,
      confidence: Math.floor(Math.random() * 20) + 80
    });
  };

  // Theme and language handlers
  const handleLanguageToggle = () => {
    setLanguage(language === 'English' ? 'Hindi' : 'English');
  };

  const handleThemeToggle = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const handleToggleOffline = () => {
    setIsOffline(!isOffline);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'predict':
        return (
          <PredictScreen
            t={t}
            formData={formData}
            predictionResult={predictionResult}
            onBackPress={handleNavigateToHome}
            onFormDataChange={handleFormDataChange}
            onPredict={handlePredict}
          />
        );
      case 'recommendations':
        return (
          <RecommendationsScreen
            t={t}
            onBackPress={handleNavigateToHome}
          />
        );
      case 'weather':
        return (
          <WeatherScreen
            t={t}
            isOffline={isOffline}
            onBackPress={handleNavigateToHome}
            onToggleOffline={handleToggleOffline}
          />
        );
      default:
        return (
          <HomeScreen
            t={t}
            currentTime={currentTime}
            language={language}
            isDarkTheme={isDarkTheme}
            isOffline={isOffline}
            onLanguageToggle={handleLanguageToggle}
            onThemeToggle={handleThemeToggle}
            onNavigateToPredict={handleNavigateToPredict}
            onNavigateToWeather={handleNavigateToWeather}
            onNavigateToRecommendations={handleNavigateToRecommendations}
          />
        );
    }
  };

  return (
    <SafeAreaView style={[styles.app, isDarkTheme && styles.darkTheme]}>
      <StatusBar barStyle={isDarkTheme ? 'light-content' : 'dark-content'} backgroundColor={isDarkTheme ? '#1a1a2e' : '#667eea'} />
      {renderScreen()}
    </SafeAreaView>
  );
};

const styles = {
  app: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  darkTheme: {
    backgroundColor: '#1a1a2e',
  },
};

export default AgriYantraApp;
