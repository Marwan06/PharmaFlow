import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function EmployeesPage() {
  return <EntityPage type="employees" config={entityConfigs.employees} />;
}
