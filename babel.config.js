module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@': './src',
          '@app': './src/app',
          '@components': './src/components',
          '@features': './src/features',
          '@navigation': './src/navigation',
          '@quotes': './src/quotes',
          '@i18n': './src/i18n',
          '@theme': './src/theme',
          '@store': './src/store',
          '@services': './src/services',
          '@utils': './src/utils',
          '@config': './src/config',
        },
      },
    ],
  ],
};
