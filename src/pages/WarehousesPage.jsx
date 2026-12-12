import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function WarehousesPage() {
  return <EntityPage type="warehouses" config={entityConfigs.warehouses} />;
}
