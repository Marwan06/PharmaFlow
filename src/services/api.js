const API_URL = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:4000/api' : '/api')).replace(/\/$/, '');
const TOKEN_KEY = 'pdms_access_token';

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) window.dispatchEvent(new Event('pdms:unauthorized'));
    throw new Error(payload.error || 'The API request failed.');
  }
  return payload.data;
}

export const api = {
  health: () => request('/health'),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
  dashboard: () => request('/dashboard'),
  search: (query) => request(`/search?q=${encodeURIComponent(query)}`),
  list: (type, search = '') => request(`/${type}${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  get: (type, id) => request(`/${type}/${id}`),
  create: (type, payload) => request(`/${type}`, { method: 'POST', body: JSON.stringify(payload) }),
  update: (type, id, payload) => request(`/${type}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (type, id) => request(`/${type}/${id}`, { method: 'DELETE' }),
};

export { API_URL, TOKEN_KEY };
