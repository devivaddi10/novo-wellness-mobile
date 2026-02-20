/**
 * @format
 */

import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { AppRegistry, LogBox } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Suppress React Native Legacy Architecture warning
LogBox.ignoreLogs([
  'The app is running using the Legacy Architecture',
]);

// Suppress console warnings for Legacy Architecture
const originalWarn = console.warn;
console.warn = (...args) => {
  if (
    typeof args[0] === 'string' &&
    args[0].includes('Legacy Architecture')
  ) {
    return;
  }
  originalWarn(...args);
};

AppRegistry.registerComponent(appName, () => App);
