import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export function useApiHealth() {
  const [state, setState] = useState({ loading: true, online: false });
  useEffect(() => {
    let active = true;
    api.health().then(() => active && setState({ loading: false, online: true })).catch(() => active && setState({ loading: false, online: false }));
    return () => { active = false; };
  }, []);
  return state;
}
