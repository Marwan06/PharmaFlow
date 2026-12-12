import { createContext, useContext, useMemo, useState } from 'react';

const ApiStatusContext = createContext(null);

export function ApiStatusProvider({ children }) {
  const [online, setOnline] = useState(false);
  const value = useMemo(() => ({ online, setOnline }), [online]);
  return <ApiStatusContext.Provider value={value}>{children}</ApiStatusContext.Provider>;
}

export function useApiStatus() {
  const context = useContext(ApiStatusContext);
  if (!context) throw new Error('useApiStatus must be used inside ApiStatusProvider');
  return context;
}
