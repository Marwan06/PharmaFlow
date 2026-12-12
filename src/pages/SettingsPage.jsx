import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function SettingsPage() {
  return <EntityPage type="settings" config={entityConfigs.settings} />;
}
