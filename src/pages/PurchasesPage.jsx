import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function PurchasesPage() {
  return <EntityPage type="purchases" config={entityConfigs.purchases} />;
}
