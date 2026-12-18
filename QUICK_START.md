# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize Native Projects

You need to create the iOS and Android native projects. The easiest way:

```bash
# Create a temporary RN project to get native folders
npx react-native init TempProject --template react-native-template-typescript

# Copy native folders
cp -r TempProject/ios ./ios
cp -r TempProject/android ./android

# Update project name (see SETUP.md for details)
# Then delete temp project
rm -rf TempProject
```

### 3. Install iOS Pods (macOS only)
```bash
cd ios && pod install && cd ..
```

### 4. Run the App

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

## 📁 Project Structure Overview

```
src/
├── components/     # Reusable UI (QuoteCard, LoadingSpinner, etc.)
├── screens/        # Main screens (Home, Favorites, Settings, etc.)
├── navigation/     # React Navigation setup
├── store/          # Zustand state management
├── services/       # Business logic (QuoteService)
├── types/          # TypeScript definitions
├── constants/      # Theme, colors, sample quotes
└── utils/          # Helper functions
```

## 🎨 Key Features Implemented

✅ **Navigation** - Stack + Tab navigation
✅ **State Management** - Zustand with AsyncStorage persistence
✅ **TypeScript** - Full type safety
✅ **Theming** - Centralized theme system
✅ **Search** - Quote search functionality
✅ **Favorites** - Save and manage favorite quotes
✅ **Code Quality** - ESLint, Prettier, Jest configured

## 📝 Next Steps

1. **Add More Quotes**: Edit `src/constants/quotes.ts`
2. **Customize Theme**: Edit `src/constants/theme.ts` and `colors.ts`
3. **Add Icons**: Install and configure `react-native-vector-icons`
4. **Add API**: Implement API calls in `src/services/quoteService.ts`

## 🐛 Common Issues

**TypeScript errors?** - Run `npm install` first, packages need to be installed.

**Metro bundler issues?** - Try `npm start -- --reset-cache`

**Build fails?** - See SETUP.md for detailed troubleshooting

## 📚 Documentation

- **README.md** - Full project documentation
- **SETUP.md** - Detailed setup instructions
- **Code comments** - Inline documentation in source files

---

Happy coding! 🙏

