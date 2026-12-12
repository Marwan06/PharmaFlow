import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { navGroups } from '../constants/navigation.js';
import Icon from '../components/ui/Icon.jsx';
import SearchPanel from '../components/overlays/SearchPanel.jsx';
import Toast from '../components/overlays/Toast.jsx';
import useToast from '../hooks/useToast.js';
import { useAuth } from '../store/AuthContext.jsx';
import { tr } from '../i18n.js';


function Brand({ language }) {
  return (
    <div className="brand-lockup">
      <div className="brand-mark"><Icon name="bi-capsule" /></div>
      <div>
        <div className="brand-name">Pharma<span>Flow</span></div>
        <div className="brand-subtitle">{tr('Distribution OS', language)}</div>
      </div>
    </div>
  );
}


function Sidebar({ open, onClose, language }) {
  return (
    <>
      <div className={`sidebar-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`app-sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-top">
          <Brand language={language} />
          <button className="sidebar-close d-lg-none" onClick={onClose} aria-label="Close navigation"><Icon name="bi-x-lg" /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">PF</div>
          <div className="workspace-copy"><span>{tr('Workspace',language)}</span><strong>{tr('PharmaFlow HQ',language)}</strong></div>
          <Icon name="bi-chevron-expand" className="workspace-chevron" />
        </div>
        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-label">{tr(group.label,language)}</div>
              {group.items.map((item) => (
                <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={onClose}>
                  <Icon name={item.icon} />
                  <span>{tr(item.label,language)}</span>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><Icon name="bi-headset" /></div>
            <div><strong>{tr('Need a hand?',language)}</strong><span>{tr('Visit Help Center',language)}</span></div>
            <Icon name="bi-arrow-up-right" className="support-arrow" />
          </div>
          <div className="sidebar-footer"><span className="status-dot" /> {tr('All systems operational',language)}</div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ onMenu, onSearch, onNotifications, dark, setDark, language, setLanguage }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const path = location.pathname === '/' ? '/dashboard' : location.pathname;
  const current = path.split('/')[1] || 'dashboard';
  const title = current === 'dashboard' ? 'Dashboard' : current.charAt(0).toUpperCase() + current.slice(1);
  const displayName = user?.name?.trim() || user?.email?.split('@')[0] || 'User';
  const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu d-lg-none" onClick={onMenu} aria-label="Open navigation"><Icon name="bi-list" /></button>
        <div className="breadcrumbs"><span>{tr('Workspace',language)}</span><Icon name="bi-chevron-right" /><strong>{tr(title,language)}</strong></div>
      </div>
      <div className="topbar-actions">
        <button className="search-trigger" onClick={onSearch}><Icon name="bi-search" /><span>{tr('Search anything',language)}</span><kbd>⌘ K</kbd></button>
        <button className="icon-button utility-toggle" aria-label={tr('Toggle dark mode',language)} title={tr(dark ? 'Light mode' : 'Dark mode',language)} onClick={() => setDark(!dark)}><Icon name={dark ? 'bi-sun' : 'bi-moon-stars'} /></button><button className="language-toggle" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} aria-label={tr('Change language',language)}>{language === 'en' ? 'عربي' : 'English'}</button><button className="icon-button notification-button" aria-label={tr('Open notifications',language)} onClick={onNotifications}><Icon name="bi-bell" /><span className="notification-dot" /></button>
        <div className="topbar-divider" />
        <button className="profile-menu" aria-label="Sign out" onClick={logout}><div className="profile-avatar">{initials || 'U'}</div><div className="profile-copy"><strong title={displayName}>{displayName}</strong><span>{tr(user?.role || 'Staff',language)} · {tr('Sign out',language)}</span></div><Icon name="bi-box-arrow-right" /></button>
      </div>
    </header>
  );
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('pdms_theme') === 'dark');
  const [language, setLanguage] = useState(() => localStorage.getItem('pdms_language') || 'en');
  const [notifications, setNotifications] = useState([]);
  const { message: toast, showToast: toastAction, clearToast } = useToast();
  const onAction = (message) => { setNotifications((old) => [{ id: Date.now(), message, at: new Date() }, ...old].slice(0, 8)); toastAction(message); };
  useEffect(() => { localStorage.setItem('pdms_theme', dark ? 'dark' : 'light'); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => { localStorage.setItem('pdms_language', language); document.documentElement.lang = language; document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'; }, [language]);
  useEffect(() => { const key = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true); } }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key); }, []);
  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} language={language} />
      <main className="main-shell">
        <Topbar onMenu={() => setSidebarOpen(true)} onSearch={() => setSearchOpen(true)} onNotifications={() => setNotificationsOpen((v) => !v)} dark={dark} setDark={setDark} language={language} setLanguage={setLanguage} />
        {notificationsOpen && <section className="notifications-panel"><header><strong>{tr('Notifications',language)}</strong><button onClick={() => setNotifications([])}>{tr('Clear all',language)}</button></header>{notifications.length ? notifications.map((n) => <div className="notification-entry" key={n.id}><span className="notification-entry-icon"><Icon name="bi-check2-circle" /></span><div><strong>{n.message}</strong><small>{n.at.toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })}</small></div></div>) : <div className="notification-empty"><Icon name="bi-bell-slash" />{tr('You’re all caught up',language)}</div>}</section>}
        <div className="content-shell"><Outlet context={{ onAction, language }} /></div>
      </main>
      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} language={language} />
      <Toast message={toast} onClose={clearToast} />
    </div>
  );
}
