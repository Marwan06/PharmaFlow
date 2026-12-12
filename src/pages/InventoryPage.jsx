import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function InventoryPage() {
  return <EntityPage type="inventory" config={entityConfigs.inventory} />;
}
