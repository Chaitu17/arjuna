# Running Arjuna in Android Studio

## ✅ Setup Complete

Your Android development environment is now configured:
- ✅ JDK 17 installed
- ✅ Android SDK configured
- ✅ ADB (Android Debug Bridge) ready
- ✅ Project opened in Android Studio

## 🚀 Steps to Run the App

### Step 1: Start Metro Bundler
In a terminal, run:
```bash
cd /Users/chaitu/Desktop/projects/arjuna
npm start
```
Keep this terminal open - Metro bundler needs to be running for the app to work.

### Step 2: Set Up an Android Emulator (if needed)

If you don't have an emulator yet:

1. **In Android Studio:**
   - Click on "Device Manager" (phone icon in the toolbar)
   - Click "Create Device"
   - Select a device (e.g., Pixel 5)
   - Select a system image (API 33 or higher recommended)
   - Click "Finish" and wait for download

2. **Start the emulator:**
   - Click the play button next to your emulator in Device Manager
   - Wait for it to boot up

### Step 3: Build and Run

1. **Wait for Gradle Sync:**
   - Android Studio will automatically sync Gradle when you open the project
   - This may take 2-5 minutes the first time
   - Watch the bottom status bar for "Gradle sync completed"

2. **Run the App:**
   - Click the green "Run" button (▶️) in the toolbar
   - Or press `Shift + F10` (Mac: `Ctrl + R`)
   - Select your emulator or connected device
   - Click "OK"

3. **First Build:**
   - The first build will take several minutes
   - Android Studio will download dependencies and compile the app
   - You'll see progress in the "Build" tab at the bottom

### Step 4: Verify the App

Once the app launches:
- You should see the "Arjuna - Bhagavad Gita Quotes" app
- The home screen should show the list of quotes
- You can navigate between tabs (Quotes, Favorites, Settings)

## 🔧 Troubleshooting

### Gradle Sync Fails
- **Solution:** Click "File" → "Invalidate Caches" → "Invalidate and Restart"
- Wait for Android Studio to restart and sync again

### "SDK location not found"
- **Solution:** The `local.properties` file should already be created
- If not, create it at `android/local.properties` with:
  ```
  sdk.dir=/Users/chaitu/Library/Android/sdk
  ```

### "No devices found"
- **Solution:** 
  - Create an emulator (see Step 2 above)
  - Or connect a physical Android device via USB with USB debugging enabled

### Build fails with "Could not resolve dependencies"
- **Solution:** 
  - Go to "File" → "Settings" → "Build, Execution, Deployment" → "Gradle"
  - Check "Use Gradle from" and select the wrapper
  - Click "Apply" and sync again

### App crashes on launch
- **Solution:** 
  - Make sure Metro bundler is running (`npm start`)
  - Check the Logcat in Android Studio for error messages
  - Try "Build" → "Clean Project", then rebuild

## 📱 Quick Commands

### Run from Terminal (Alternative)
If you prefer command line:
```bash
# Set environment
export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"
export JAVA_HOME="/opt/homebrew/opt/openjdk@17"
export ANDROID_HOME=~/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Run
npm run android
```

### Check Connected Devices
```bash
adb devices
```

### View Logs
```bash
adb logcat | grep ReactNativeJS
```

## 🎯 Next Steps

1. **Customize the App:**
   - Edit `src/constants/quotes.ts` to add more quotes
   - Modify `src/constants/theme.ts` to change colors
   - Update screens in `src/screens/`

2. **Add Features:**
   - Implement API integration in `src/services/quoteService.ts`
   - Add more screens and navigation
   - Implement sharing functionality

3. **Build for Release:**
   - Generate signed APK: "Build" → "Generate Signed Bundle / APK"
   - Follow Android Studio's wizard to create a release build

## 📚 Resources

- [React Native Android Setup](https://reactnative.dev/docs/environment-setup)
- [Android Studio Guide](https://developer.android.com/studio/intro)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)

---

**Happy Coding! 🙏**


