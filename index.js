/**
 * @format
 */

// MUST be at the very top — before ANYTHING else
import 'react-native-gesture-handler';

// Polyfills (optional but recommended)
import 'react-native-url-polyfill/auto';

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
