# Node.js Fix Guide

Your Node.js installation has a broken `icu4c` library. This is a common issue when Homebrew updates the icu4c library but Node.js still references the old version.

## Quick Fix

Run these commands in your terminal:

```bash
# Update Homebrew and upgrade Node.js
brew update
brew upgrade node

# OR reinstall Node.js completely
brew uninstall node
brew install node
```

## Alternative: Use Node Version Manager (Recommended)

If you frequently work with different Node.js versions, consider using `nvm`:

```bash
# Install nvm (if not installed)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Restart terminal, then install Node.js
nvm install 20
nvm use 20
```

## Verify Fix

After fixing, verify Node.js works:

```bash
node --version
npm --version
```

## Then Run the App

```bash
# Install dependencies (if not done)
npm install

# For iOS
cd ios && pod install && cd ..
npm run ios

# For Android
npm run android
```
