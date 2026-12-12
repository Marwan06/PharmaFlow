import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function FinancePage() {
  return <EntityPage type="finance" config={entityConfigs.finance} />;
}
