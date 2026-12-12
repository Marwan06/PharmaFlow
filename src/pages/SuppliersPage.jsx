import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function SuppliersPage() {
  return <EntityPage type="suppliers" config={entityConfigs.suppliers} />;
}
