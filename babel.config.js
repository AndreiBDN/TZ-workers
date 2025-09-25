module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          app: './src',
          navigation: './src/presentation/navigation',
          components: './src/presentation/components',
          assets: './src/assets',
        },
      },
    ],
  ],
};
