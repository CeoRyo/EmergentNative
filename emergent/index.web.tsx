import { AppRegistry } from 'react-native';
import AppShell from './AppShell';
AppRegistry.registerComponent('Emergent', () => AppShell);
AppRegistry.runApplication('Emergent', {
  rootTag: document.getElementById('root'),
});