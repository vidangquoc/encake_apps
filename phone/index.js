/**
 * @format
 */

import {AppRegistry} from 'react-native';
import {App} from './src/common/App';
//import App from './storybook';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
