#!/bin/bash

# Android Build and Run Script for Arjuna

# Set up Java
export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"
export JAVA_HOME="/opt/homebrew/opt/openjdk@17"

# Set up Android SDK
export ANDROID_HOME=~/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin

# Check if Android Studio is installed
if [ -d "/Applications/Android Studio.app" ]; then
    echo "✅ Android Studio found"
else
    echo "⚠️  Android Studio not found in /Applications"
    echo "   Please install Android Studio from https://developer.android.com/studio"
    exit 1
fi

# Check Java
if command -v java &> /dev/null; then
    echo "✅ Java found: $(java -version 2>&1 | head -1)"
else
    echo "❌ Java not found. Please install JDK 17"
    exit 1
fi

# Check Android SDK
if [ -d "$ANDROID_HOME" ]; then
    echo "✅ Android SDK found at $ANDROID_HOME"
else
    echo "❌ Android SDK not found at $ANDROID_HOME"
    exit 1
fi

# Check ADB
if command -v adb &> /dev/null; then
    echo "✅ ADB found"
    echo ""
    echo "Connected devices:"
    adb devices
else
    echo "⚠️  ADB not found in PATH"
fi

echo ""
echo "🚀 Opening project in Android Studio..."
echo ""

# Open Android Studio with the project
open -a "Android Studio" android/

echo ""
echo "📝 Instructions:"
echo "1. Wait for Android Studio to sync Gradle (this may take a few minutes)"
echo "2. Once synced, click 'Run' button or press Shift+F10"
echo "3. Select an emulator or connected device"
echo "4. The app will build and install automatically"
echo ""
echo "💡 Tip: Make sure Metro bundler is running in another terminal:"
echo "   npm start"


