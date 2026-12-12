import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function DeliveriesPage() {
  return <EntityPage type="deliveries" config={entityConfigs.deliveries} />;
}
