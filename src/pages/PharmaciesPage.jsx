import EntityPage from './EntityPage.jsx';
import { entityConfigs } from '../constants/entityConfigs.js';

export default function PharmaciesPage() {
  return <EntityPage type="pharmacies" config={entityConfigs.pharmacies} />;
}
