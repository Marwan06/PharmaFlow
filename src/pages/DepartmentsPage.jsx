import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function DepartmentsPage() {
  return <EntityPage type="departments" config={entityConfigs.departments} />;
}
