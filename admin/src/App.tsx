import { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Orders from './pages/Orders';
import {
  ChevronDown,
  CircleHelp,
  ClipboardList,
  DoorOpen,
  LayoutDashboard,
  Leaf,
  Menu,
  PackageOpen,
  Shapes,
} from 'lucide-react';
import {
  clearToken,
  getCurrentUser,
  getToken,
  resources,
  type AdminUser,
  type ResourceKey,
} from './api';

type ViewKey = 'overview' | ResourceKey;

const navigation: { key: ViewKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'overview', label: 'Vue d’ensemble', icon: LayoutDashboard },
  { key: 'products', label: 'Produits', icon: PackageOpen },
  { key: 'categories', label: 'Catégories', icon: Shapes },
  { key: 'orders', label: 'Commandes', icon: ClipboardList },
];


function App() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [view, setView] = useState<ViewKey>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const route = location.pathname.slice(1);
    setView(route === 'products' || route === 'categories' || route === 'orders' ? route : 'overview');
  }, [location.pathname]);

  useEffect(() => {
    if (!getToken()) {
      setAuthReady(true);
      return;
    }

    getCurrentUser()
      .then(setUser)
      .catch(() => {
        clearToken();
        setUser(null);
      })
      .finally(() => setAuthReady(true));
  }, []);

  function signOut() {
    clearToken();
    setUser(null);
    setView('overview');
    navigate('/');
  }

  if (!authReady) return <div className="boot-screen">Ouverture de l’atelier…</div>;
  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="app-shell">
      {mobileMenuOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Fermer le menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); navigate('/'); setView('overview'); setMobileMenuOpen(false); }}>
          <span className="brand-mark"><Leaf size={21} strokeWidth={1.8} /></span>
          <span><strong>atelier</strong><small>Maison & mobilier</small></span>
        </a>
        <div className="nav-caption">Espace boutique</div>
        <nav className="side-nav" aria-label="Navigation principale">
          {navigation.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              className={`nav-item ${view === key ? 'nav-item-active' : ''}`}
              onClick={() => {
                setView(key);
                navigate(key === 'overview' ? '/' : `/${key}`);
                setMobileMenuOpen(false);
              }}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {key === 'orders' && <span className="nav-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-panel">
            <div className="help-icon"><CircleHelp size={17} /></div>
            <strong>Besoin d’aide ?</strong>
            <span>Retrouvez les repères de gestion de la boutique.</span>
            <button onClick={() => window.open('http://localhost:1337/admin', '_blank', 'noopener')}>
              Ouvrir Strapi
            </button>
          </div>
          <div className="profile">
            <div className="avatar">{user.username.slice(0, 1).toUpperCase()}</div>
            <div className="profile-copy">
              <strong>{user.username}</strong>
              <span>Administration</span>
            </div>
            <button className="icon-button signout" onClick={signOut} aria-label="Se déconnecter" title="Se déconnecter">
              <DoorOpen size={17} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu-button" onClick={() => setMobileMenuOpen(true)} aria-label="Ouvrir le menu">
            <Menu size={20} />
          </button>
          <div className="crumb"><span>Atelier</span><span className="crumb-slash">/</span><strong>{viewLabel(view)}</strong></div>
          <div className="topbar-right">
            <span className="connection"><i /> API connectée</span>
            <button className="user-chip" onClick={signOut} title="Se déconnecter">
              <span className="avatar avatar-small">{user.username.slice(0, 1).toUpperCase()}</span>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
    </div>
  );
}

function viewLabel(view: ViewKey) {
  return view === 'overview' ? 'Vue d’ensemble' : resources[view].label;
}

export default App;
