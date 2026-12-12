import Icon from '../ui/Icon.jsx';
export default function Toast({ message, onClose }) {
  if (!message) return null;
  const isError = /failed|error|unable|could not/i.test(message);
  const arabic = document.documentElement.lang === 'ar';
  return <div className={`toast-message ${isError ? 'toast-error' : 'toast-success'}`} role={isError ? 'alert' : 'status'} aria-live={isError ? 'assertive' : 'polite'}><div className="toast-check"><Icon name={isError ? 'bi-exclamation-lg' : 'bi-check2'} /></div><div className="toast-copy"><strong>{message}</strong><span>{isError ? (arabic ? 'يرجى التحقق والمحاولة مرة أخرى' : 'Please check and try again') : (arabic ? 'تم حفظ التغيير بنجاح' : 'Your changes have been saved')}</span></div><button onClick={onClose} aria-label={arabic ? 'إغلاق التنبيه' : 'Dismiss notification'}><Icon name="bi-x-lg" /></button></div>;
}
