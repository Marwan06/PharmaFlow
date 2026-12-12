export const ENTITY_TYPES = Object.freeze([
  'employees', 'departments', 'pharmacies', 'suppliers', 'warehouses',
  'inventory', 'purchases', 'sales', 'deliveries', 'finance', 'reports', 'settings',
]);

export function isEntityType(value) {
  return ENTITY_TYPES.includes(value);
}
