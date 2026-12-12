import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function SalesPage() {
  return <EntityPage type="sales" config={entityConfigs.sales} />;
}
