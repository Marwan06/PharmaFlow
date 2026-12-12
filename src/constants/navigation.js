export const navGroups = [
  {
    label: 'Workspace',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: 'bi-grid-1x2-fill' },
      { label: 'Employees', path: '/employees', icon: 'bi-people-fill' },
      { label: 'Departments', path: '/departments', icon: 'bi-diagram-3-fill' },
      { label: 'Pharmacies', path: '/pharmacies', icon: 'bi-shop' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Suppliers', path: '/suppliers', icon: 'bi-truck' },
      { label: 'Warehouses', path: '/warehouses', icon: 'bi-building' },
      { label: 'Inventory', path: '/inventory', icon: 'bi-box-seam-fill' },
      { label: 'Purchases', path: '/purchases', icon: 'bi-bag-check-fill' },
      { label: 'Sales', path: '/sales', icon: 'bi-receipt' },
      { label: 'Deliveries', path: '/deliveries', icon: 'bi-send-fill' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Finance', path: '/finance', icon: 'bi-wallet2' },
      { label: 'Reports', path: '/reports', icon: 'bi-bar-chart-line-fill' },
    ],
  },
];
