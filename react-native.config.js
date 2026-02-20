module.exports = {
  project: {
    android: {
      sourceDir: './android',
      appName: 'app',
      packageName: 'com.novo_wellness',
    },
  },
  assets: ['./node_modules/react-native-vector-icons/Fonts'],
  dependencies: {
    // Add this to enable the New Architecture for specific dependencies
    // 'react-native': {
    //   platforms: {
    //     android: {
    //       newArchEnabled: true,
    //     },
    //     ios: {
    //       newArchEnabled: true,
    //     },
    //   },
    // },
  },
};
