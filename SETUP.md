# Setup Guide

This guide will help you complete the React Native project setup.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Initialize Native Projects

Since this project was set up manually, you need to initialize the native iOS and Android projects. You have two options:

### Option A: Use React Native CLI (Recommended)

1. **Create a temporary React Native project** to get the native folders:
   ```bash
   npx react-native init TempProject --template react-native-template-typescript
   ```

2. **Copy the native folders**:
   ```bash
   cp -r TempProject/ios ./ios
   cp -r TempProject/android ./android
   ```

3. **Update the project name** in native files:
   - In `ios/Arjuna.xcodeproj/project.pbxproj`, replace `TempProject` with `Arjuna`
   - In `android/settings.gradle`, update the project name
   - In `android/app/src/main/java/com/tempproject/`, rename folder to `com/arjuna/`
   - Update package names in `AndroidManifest.xml` and Java/Kotlin files

4. **Clean up**:
   ```bash
   rm -rf TempProject
   ```

### Option B: Use Expo (Alternative)

If you prefer Expo's managed workflow:

```bash
npx create-expo-app@latest --template blank-typescript
# Then copy the src/ folder and configuration files
```

## Step 3: Install iOS Dependencies (macOS only)

```bash
cd ios && pod install && cd ..
```

## Step 4: Configure Android

1. Open Android Studio
2. Open the `android` folder
3. Let Gradle sync complete
4. Ensure you have an Android SDK installed (API level 33 or higher recommended)

## Step 5: Run the App

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

## Troubleshooting

### Metro Bundler Issues
If you encounter Metro bundler issues:
```bash
npm start -- --reset-cache
```

### iOS Build Issues
- Make sure Xcode is up to date
- Run `pod install` in the `ios` directory
- Clean build folder in Xcode (Cmd+Shift+K)

### Android Build Issues
- Make sure Android Studio and SDK are properly installed
- Check that `ANDROID_HOME` environment variable is set
- Clean build: `cd android && ./gradlew clean && cd ..`

### TypeScript Errors
Run type checking:
```bash
npm run type-check
```

### Linting Issues
Fix automatically:
```bash
npm run lint:fix
```

## Next Steps

1. Review the code structure in `src/`
2. Add more quotes to `src/constants/quotes.ts`
3. Customize the theme in `src/constants/theme.ts`
4. Start building features!

## Notes

- The app uses path aliases configured in `tsconfig.json` and `babel.config.js`
- State management is handled by Zustand with AsyncStorage persistence
- Navigation uses React Navigation v6
- All quotes are currently stored locally in `src/constants/quotes.ts`

