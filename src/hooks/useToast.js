import { useCallback, useEffect, useRef, useState } from 'react';

export default function useToast(duration = 3500) {
  const [message, setMessage] = useState('');
  const timeoutRef = useRef(null);

  const clearToast = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    setMessage('');
  }, []);

  const showToast = useCallback((nextMessage) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setMessage(nextMessage);
    timeoutRef.current = window.setTimeout(() => {
      setMessage('');
      timeoutRef.current = null;
    }, duration);
  }, [duration]);

  useEffect(() => () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
  }, []);

  return { message, showToast, clearToast };
}
