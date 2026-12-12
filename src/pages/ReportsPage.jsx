import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function ReportsPage() {
  return <EntityPage type="reports" config={entityConfigs.reports} />;
}
