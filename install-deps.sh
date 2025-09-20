#!/bin/bash

echo "Installing AgriYantra dependencies..."

# Install npm dependencies
echo "Installing npm packages..."
npm install

# Install Expo-specific packages
echo "Installing Expo packages..."
npx expo install expo-linear-gradient expo-blur

echo "Installation complete!"
echo ""
echo "To start the app, run:"
echo "npm start"
echo ""
echo "Then scan the QR code with Expo Go app on your phone"
echo "Or press 'i' for iOS simulator or 'a' for Android emulator"
