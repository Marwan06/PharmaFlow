import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/ui/Icon.jsx';
import { useAuth } from '../store/AuthContext.jsx';
import { tr } from '../i18n.js';

export default function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [language, setLanguage] = useState(() => localStorage.getItem('pdms_language') || 'en');
  useEffect(() => { document.documentElement.lang = language; document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'; }, [language]);
  const setLang = () => { const next = language === 'en' ? 'ar' : 'en'; setLanguage(next); localStorage.setItem('pdms_language', next); document.documentElement.lang = next; document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr'; };
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [registerMode, setRegisterMode] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (event) => { event.preventDefault(); setError(''); setBusy(true); try { if (registerMode) await register(form); else await login(form); navigate(location.state?.from || '/dashboard', { replace: true }); } catch (err) { setError(tr(err.message, language)); } finally { setBusy(false); } };
  return <main className="auth-page"><section className="auth-card"><button className="language-toggle auth-language" onClick={setLang}>{language==='en'?'عربي':'English'}</button><div className="auth-brand"><div className="brand-mark"><Icon name="bi-capsule" /></div><div><strong>Pharma<span>Flow</span></strong><small>{tr('Distribution OS',language)}</small></div></div><div className="auth-heading"><span>{tr('SECURE WORKSPACE',language)}</span><h1>{tr(registerMode ? 'Create your account' : 'Welcome back',language)}</h1><p>{tr(registerMode ? 'Join your distribution workspace.' : 'Sign in to manage your distribution operation.',language)}</p></div><form onSubmit={submit} className="auth-form">{registerMode && <label>{tr('Full name',language)}<input type="text" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={tr('Your full name',language)} /></label>}<label>{tr('Email address',language)}<input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={tr('Email placeholder',language)} /></label><label>{tr('Password',language)}<input type="password" required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} minLength={registerMode ? 8 : undefined} placeholder={tr(registerMode ? 'At least 8 characters' : 'Your password',language)} /></label>{error && <div className="auth-error"><Icon name="bi-exclamation-circle" />{error}</div>}<button className="action-button btn-primary auth-submit" disabled={busy}>{busy ? (tr(registerMode ? 'Creating account…' : 'Signing in…',language)) : (tr(registerMode ? 'Create account' : 'Sign in',language))} <Icon name="bi-arrow-right" /></button></form><button type="button" className="auth-mode-toggle" onClick={() => { setRegisterMode(!registerMode); setError(''); }}>{tr(registerMode ? 'Already have an account? Sign in' : 'New here? Create an account',language)}</button></section></main>;
}
