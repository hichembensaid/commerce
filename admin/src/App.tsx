import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  DoorOpen,
  Eye,
  LayoutDashboard,
  Leaf,
  LockKeyhole,
  Pencil,
  Plus,
  Menu,
  PackageOpen,
  Search,
  Shapes,
  Trash2,
  X,
} from 'lucide-react';
import {
  clearToken,
  createEntry,
  deleteEntry,
  getCurrentUser,
  getEntries,
  getOverview,
  getToken,
  login,
  resources,
  updateEntry,
  uploadImages,
  type AdminUser,
  type Entry,
  type ResourceKey,
} from './api';

type ViewKey = 'overview' | ResourceKey;

const navigation: { key: ViewKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'overview', label: 'Vue d’ensemble', icon: LayoutDashboard },
  { key: 'products', label: 'Produits', icon: PackageOpen },
  { key: 'categories', label: 'Catégories', icon: Shapes },
  { key: 'orders', label: 'Commandes', icon: ClipboardList },
];

function messageOf(error: unknown) {
  return error instanceof Error ? error.message : 'Une erreur inattendue est survenue.';
}

function App() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [view, setView] = useState<ViewKey>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        <a className="brand" href="#" onClick={() => setView('overview')}>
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
        {view === 'overview' ? <Overview onNavigate={setView} /> : <ResourceView key={view} resource={view} />}
      </main>
    </div>
  );
}

function viewLabel(view: ViewKey) {
  return view === 'overview' ? 'Vue d’ensemble' : resources[view].label;
}

function Login({ onLogin }: { onLogin: (user: AdminUser) => void }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      onLogin(await login(identifier, password));
    } catch (loginError) {
      setError(messageOf(loginError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-story">
        <a className="brand brand-light" href="#">
          <span className="brand-mark"><Leaf size={21} /></span>
          <span><strong>atelier</strong><small>Maison & mobilier</small></span>
        </a>
        <div className="story-content">
          <span className="story-kicker">L’espace de la boutique</span>
          <h1>Des objets faits pour durer.<br /><em>Une boutique bien tenue.</em></h1>
          <p>Retrouvez ici vos collections, vos catégories et les commandes de vos clients.</p>
        </div>
        <div className="story-foot"><span>Une maison, pièce après pièce.</span><span>© Atelier</span></div>
      </section>
      <section className="login-form-side">
        <form className="login-form" onSubmit={submit}>
          <div className="login-lock"><LockKeyhole size={20} /></div>
          <p className="eyebrow">Accès réservé</p>
          <h2>Bon retour.</h2>
          <p className="login-intro">Connectez-vous avec votre compte d’administration Strapi.</p>
          <label htmlFor="identifier">E-mail ou identifiant</label>
          <input
            id="identifier"
            autoComplete="username"
            required
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder="nom@boutique.fr"
          />
          <div className="password-label"><label htmlFor="password">Mot de passe</label></div>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Votre mot de passe"
          />
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="primary-button login-submit" disabled={loading}>
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
          <div className="login-security"><LockKeyhole size={13} /> Connexion sécurisée par Strapi</div>
        </form>
      </section>
    </main>
  );
}

function Overview({ onNavigate }: { onNavigate: (view: ViewKey) => void }) {
  const [data, setData] = useState<[Entry[], Entry[], Entry[]] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getOverview().then(([productsData, categoriesData, ordersData]) => {
      setData([productsData, categoriesData, ordersData]);
    }).catch((loadError) => setError(messageOf(loadError)));
  }, []);

  const [products, categories, orders] = data ?? [[], [], []];
  const totalRevenue = orders.reduce((total, order) => total + (order.totalCents ?? 0), 0);
  const latestOrders = [...orders].slice(0, 5);

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Votre boutique, en un regard</p>
          <h1>Bonjour, bienvenue à l’atelier.</h1>
          <p className="page-subtitle">Voici ce qui se passe dans votre maison aujourd’hui.</p>
        </div>
        <span className="date-stamp">{new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date())}</span>
      </div>
      {error && <div className="notice-error" role="alert">{error}</div>}
      <section className="metric-grid" aria-label="Résumé de la boutique">
        <Metric icon={PackageOpen} label="Produits en catalogue" value={data ? products.length.toString() : '—'} note="Références disponibles" tone="green" />
        <Metric icon={Shapes} label="Catégories" value={data ? categories.length.toString() : '—'} note="Univers de la boutique" tone="sand" />
        <Metric icon={ClipboardList} label="Commandes" value={data ? orders.length.toString() : '—'} note="Toutes périodes" tone="clay" />
        <Metric icon={ArrowUpRight} label="Chiffre des commandes" value={data ? formatPrice(totalRevenue) : '—'} note="Total enregistré" tone="blue" />
      </section>
      <section className="overview-grid">
        <div className="panel orders-panel">
          <div className="panel-heading">
            <div><h2>Commandes récentes</h2><p>Les dernières commandes de la boutique</p></div>
            <button className="text-button" onClick={() => onNavigate('orders')}>Voir les commandes <ArrowUpRight size={15} /></button>
          </div>
          <OrdersTable orders={latestOrders} loading={!data && !error} compact />
        </div>
        <div className="panel catalog-panel">
          <div className="panel-heading"><div><h2>Dans la boutique</h2><p>Accès rapide au catalogue</p></div></div>
          <div className="catalog-links">
            <CatalogLink icon={PackageOpen} label="Produits" count={data ? products.length : null} onClick={() => onNavigate('products')} />
            <CatalogLink icon={Shapes} label="Catégories" count={data ? categories.length : null} onClick={() => onNavigate('categories')} />
          </div>
          <div className="catalog-note"><span className="note-mark"><Leaf size={17} /></span><span>Un catalogue clair aide vos clients à trouver la bonne pièce.</span></div>
        </div>
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value, note, tone }: {
  icon: typeof PackageOpen; label: string; value: string; note: string; tone: string;
}) {
  return (
    <div className={`metric-card tone-${tone}`}>
      <div className="metric-top"><span className="metric-icon"><Icon size={18} /></span><span className="metric-note-icon"><ArrowDownRight size={16} /></span></div>
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
      <div className="metric-note">{note}</div>
    </div>
  );
}

function CatalogLink({ icon: Icon, label, count, onClick }: {
  icon: typeof PackageOpen; label: string; count: number | null; onClick: () => void;
}) {
  return (
    <button className="catalog-link" onClick={onClick}>
      <span className="catalog-icon"><Icon size={18} /></span><span>{label}</span>
      {count !== null && <small>{count}</small>}
      <ArrowUpRight className="catalog-arrow" size={16} />
    </button>
  );
}

function ResourceView({ resource }: { resource: ResourceKey }) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [allEntries, setAllEntries] = useState<Entry[] | null>(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selected, setSelected] = useState<Entry | null>(null);
  const [editing, setEditing] = useState<Entry | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Entry | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, query]);

  const categoryIdsForFilter = useMemo(() => {
    if (resource !== 'products' || !selectedCategory || !allEntries) return undefined;
    const parentCategory = allEntries.find(c => {
      const name = recordString(c.nameFr) || recordString(c.name);
      return name === selectedCategory;
    });
    if (!parentCategory) return undefined;
    const parentId = String(parentCategory.documentId ?? parentCategory.id);
    const ids = [parentId];
    for (const cat of allEntries) {
      const catParentId = categoryParentId(cat);
      if (catParentId === parentId) {
        ids.push(String(cat.documentId ?? cat.id));
      }
    }
    return ids;
  }, [selectedCategory, allEntries, resource]);

  useEffect(() => {
    if (resource === 'products') {
      getEntries('products', currentPage, pageSize, undefined, categoryIdsForFilter)
        .then((result) => {
          setEntries(result.data);
          setTotalCount(result.total);
        })
        .catch((loadError) => setError(messageOf(loadError)));
    } else {
      getEntries(resource)
        .then((result) => {
          setEntries(result.data);
          setTotalCount(result.total);
        })
        .catch((loadError) => setError(messageOf(loadError)));
    }
  }, [resource, currentPage, categoryIdsForFilter]);

  useEffect(() => {
    if (resource === 'products') {
      getEntries('categories')
        .then((result) => setAllEntries(result.data))
        .catch(() => {});
    } else {
      setAllEntries(null);
    }
  }, [resource]);

  async function refreshEntries() {
    const result = await getEntries(resource, currentPage, pageSize);
    setEntries(result.data);
    setTotalCount(result.total);
  }

  async function saveEntry(data: Record<string, unknown>) {
    setSaving(true);
    setActionError('');
    try {
      if (editing) await updateEntry(resource, editing, data);
      else await createEntry(resource, data);
      setEditing(null);
      setCreating(false);
      setNotice(editing ? 'Modifications enregistrées.' : 'Élément ajouté.');
      window.setTimeout(() => setNotice(''), 3500);
    } catch (saveError) {
      setActionError(messageOf(saveError));
      setSaving(false);
      return;
    }
    setSaving(false);
    try {
      await refreshEntries();
    } catch (refreshError) {
      setError(`Enregistrement effectué, mais la liste n’a pas pu être actualisée : ${messageOf(refreshError)}`);
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    setSaving(true);
    setActionError('');
    try {
      await deleteEntry(resource, deleting);
      setDeleting(null);
      setNotice('Élément supprimé.');
      window.setTimeout(() => setNotice(''), 3500);
    } catch (deleteError) {
      setActionError(messageOf(deleteError));
      setSaving(false);
      return;
    }
    setSaving(false);
    try {
      await refreshEntries();
    } catch (refreshError) {
      setError(`Suppression effectuée, mais la liste n’a pas pu être actualisée : ${messageOf(refreshError)}`);
    }
  }

  const filtered = useMemo(() => {
    if (!entries) return [];
    if (!query) return entries;
    return entries.filter((entry) => {
      const name = displayName(entry, resource).toLocaleLowerCase('fr');
      return name.includes(query.toLocaleLowerCase('fr'));
    });
  }, [entries, query, resource]);

  const parentCategories = useMemo(() => {
    if (resource !== 'products' || !allEntries) return [];
    const parents = new Map<string, Entry>();
    for (const cat of allEntries) {
      const parentId = categoryParentId(cat);
      if (!parentId) {
        const name = recordString(cat.nameFr) || recordString(cat.name);
        if (name) parents.set(name, cat);
      }
    }
    return Array.from(parents.values()).map(cat => ({
      id: String(cat.documentId ?? cat.id),
      name: recordString(cat.nameFr) || recordString(cat.name) || 'Sans nom',
    })).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  }, [allEntries, resource]);

  const groupedProducts = useMemo(() => {
    if (resource !== 'products') return null;
    const groups = new Map<string, Map<string, Entry[]>>();
    for (const entry of filtered) {
      const cats = productCategoryNames(entry.categories);
      const parentName = cats.categories[0] || 'Non catégorisé';
      const subName = cats.subcategories[0] || 'Sans sous-catégorie';
      if (!groups.has(parentName)) groups.set(parentName, new Map());
      const subMap = groups.get(parentName)!;
      if (!subMap.has(subName)) subMap.set(subName, []);
      subMap.get(subName)!.push(entry);
    }
    return groups;
  }, [filtered, resource]);

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="page-content">
      <div className="page-heading resource-heading">
        <div>
          <p className="eyebrow">Gestion de la boutique</p>
          <h1>{resources[resource].label}</h1>
          <p className="page-subtitle">Consultez et gérez les éléments enregistrés dans Strapi.</p>
        </div>
        <div className="heading-actions">
          <span className="result-count">{entries ? `${entries.length} élément${entries.length > 1 ? 's' : ''}` : 'Chargement…'}</span>
          <button className="primary-button add-button" onClick={() => { setActionError(''); setCreating(true); }}>
            <Plus size={16} /> Ajouter
          </button>
        </div>
      </div>
      {error && <div className="notice-error" role="alert">{error}</div>}
      {actionError && !creating && !editing && !deleting && <div className="notice-error" role="alert">{actionError}</div>}
      {notice && <div className="notice-success" role="status">{notice}</div>}
      <section className="panel resource-panel">
        <div className="resource-toolbar">
          <div className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Rechercher un(e) ${resources[resource].singular}`} aria-label="Rechercher" /></div>
          {resource === 'products' && parentCategories.length > 0 && (
            <select
              className="category-filter"
              value={selectedCategory}
              onChange={(event) => { setSelectedCategory(event.target.value); setCurrentPage(1); }}
            >
              <option value="">Toutes les catégories</option>
              {parentCategories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          )}
        </div>
        {resource === 'orders' ? (
          <OrdersTable
            orders={filtered}
            loading={!entries && !error}
            onView={setSelected}
            onEdit={setEditing}
            onDelete={setDeleting}
          />
        ) : resource === 'products' && groupedProducts ? (
          <GroupedProductsTable
            groupedProducts={groupedProducts}
            loading={!entries && !error}
            editable
            onView={setSelected}
            onEdit={setEditing}
            onDelete={setDeleting}
          />
        ) : (
          <ResourceTable
            resource={resource}
            entries={filtered}
            hierarchyEntries={entries ?? []}
            loading={!entries && !error}
            editable
            onView={setSelected}
            onEdit={setEditing}
            onDelete={setDeleting}
          />
        )}
        {resource === 'products' && totalPages > 1 && (
          <div className="table-pagination">
            <button
              className="pagination-button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
            >
              Précédent
            </button>
            <span className="pagination-info">Page {currentPage} sur {totalPages}</span>
            <button
              className="pagination-button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              Suivant
            </button>
          </div>
        )}
      </section>
      {(creating || editing) && (
        <EntryEditor
          resource={resource}
          entry={editing ?? undefined}
          saving={saving}
          error={actionError}
          onClose={() => { setCreating(false); setEditing(null); setActionError(''); }}
          onSave={saveEntry}
        />
      )}
      {selected && <EntryDetails entry={selected} resource={resource} onClose={() => setSelected(null)} />}
      {deleting && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setDeleting(null);
        }}>
          <section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
            <button className="modal-close" onClick={() => setDeleting(null)} aria-label="Fermer" disabled={saving}><X size={18} /></button>
            <div className="delete-icon"><Trash2 size={20} /></div>
            <h2 id="delete-title">Supprimer cet élément ?</h2>
            <p>« {displayName(deleting, resource)} » sera supprimé définitivement de la boutique.</p>
            {resource !== 'orders' && <p>Ses photos seront également supprimées définitivement, même si elles sont utilisées ailleurs.</p>}
            {actionError && <div className="form-error" role="alert">{actionError}</div>}
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setDeleting(null)} disabled={saving}>Annuler</button>
              <button className="danger-button" onClick={confirmDelete} disabled={saving}>{saving ? 'Suppression…' : 'Supprimer'}</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function ResourceTable({
  resource, entries, hierarchyEntries = entries, loading, editable, onView, onEdit, onDelete,
}: {
  resource: ResourceKey;
  entries: Entry[];
  hierarchyEntries?: Entry[];
  loading: boolean;
  editable: boolean;
  onView: (entry: Entry) => void;
  onEdit: (entry: Entry) => void;
  onDelete: (entry: Entry) => void;
}) {
  if (loading) return <div className="table-state">Chargement du catalogue…</div>;
  if (!entries.length) return <div className="table-state">Aucun élément ne correspond à cette recherche.</div>;
  const visibleIds = new Set(entries.map((entry) => String(entry.documentId ?? entry.id)));
  const rows = resource === 'categories'
    ? orderedCategories(hierarchyEntries).filter(({ category }) => visibleIds.has(String(category.documentId ?? category.id)))
    : entries.map((category) => ({ category, depth: 0 }));
  return (
    <div className="table-scroll">
      <table>
        <thead><tr>
          <th>{resource === 'products' ? 'Produit' : resource === 'categories' ? 'Catégorie' : 'Détail'}</th>
          {resource !== 'products' && resource !== 'categories' && <th>Identifiant</th>}
          {resource === 'products' && <><th>Catégorie</th><th>Sous-catégorie</th><th>Prix</th><th>Prix promo</th><th>Disponibilité</th></>}
          {resource === 'categories' && <th>Statut</th>}
          <th>Créé le</th>
          <th>Actions</th>
        </tr></thead>
        <tbody>{rows.map(({ category: entry, depth }) => {
          const title = displayName(entry, resource);
          const image = typeof entry.image === 'string' ? entry.image : '';
          const parent = relationRecords(entry.parent)[0];
          const parentName = parent && (recordString(parent.nameFr) || recordString(parent.name));
          return (
            <tr key={entry.documentId ?? entry.id}>
              <td><div
                className={`entry-cell${resource === 'categories' ? ' category-table-entry' : ''}`}
                style={resource === 'categories' ? { paddingLeft: depth * 24 } : undefined}
              >
                {resource === 'categories' && categoryParentId(entry) && <span className="category-branch" aria-hidden="true">↳</span>}
                {image ? <img src={resolveImage(image)} alt="" /> : <span className="entry-placeholder"><PackageOpen size={17} /></span>}
                <div>
                  <strong>{title}</strong>
                  {resource === 'categories' && <small className="category-table-context">
                    {categoryParentId(entry) ? `Sous-catégorie${parentName ? ` de ${parentName}` : ''}` : 'Catégorie principale'}
                  </small>}
                </div>
              </div></td>
              {resource !== 'products' && resource !== 'categories' && <td className="muted-cell">{entry.slug ?? entry.documentId ?? entry.id}</td>}
              {resource === 'products' && <>
                <td><CategoryNames names={productCategoryNames(entry.categories).categories} /></td>
                <td><CategoryNames names={productCategoryNames(entry.categories).subcategories} /></td>
                <td>{formatPrice(typeof entry.originalPriceCents === 'number' ? entry.originalPriceCents : entry.priceCents)}</td>
                <td>{isOnPromotion(entry) ? <strong className="promo-price">{formatPrice(entry.priceCents)}</strong> : <span className="muted-cell">—</span>}</td>
                <td><span className={`status-pill ${entry.stockStatus === 'out_of_stock' ? 'status-muted' : 'status-green'}`}>{stockLabel(entry.stockStatus)}</span></td>
              </>}
              {resource === 'categories' && <td><span className={`status-pill ${entry.isActive === false ? 'status-muted' : 'status-green'}`}>{entry.isActive === false ? 'Inactive' : 'Active'}</span></td>}
              <td className="muted-cell">{formatDate(entry.createdAt)}</td>
              <td><RowActions entry={entry} editable={editable} onView={onView} onEdit={onEdit} onDelete={onDelete} /></td>
            </tr>
          );
        })}</tbody>
      </table>
    </div>
  );
}

function GroupedProductsTable({
  groupedProducts, loading, editable, onView, onEdit, onDelete,
}: {
  groupedProducts: Map<string, Map<string, Entry[]>>;
  loading: boolean;
  editable: boolean;
  onView: (entry: Entry) => void;
  onEdit: (entry: Entry) => void;
  onDelete: (entry: Entry) => void;
}) {
  if (loading) return <div className="table-state">Chargement du catalogue…</div>;
  if (!groupedProducts.size) return <div className="table-state">Aucun produit ne correspond à cette recherche.</div>;
  return (
    <div className="table-scroll">
      <table>
        <thead><tr>
          <th>Produit</th>
          <th>Catégorie</th>
          <th>Sous-catégorie</th>
          <th>Prix</th>
          <th>Prix promo</th>
          <th>Disponibilité</th>
          <th>Créé le</th>
          <th>Actions</th>
        </tr></thead>
        <tbody>
          {Array.from(groupedProducts.entries()).map(([parentName, subGroups]) => {
            const subCategories = Array.from(subGroups.entries());
            return subCategories.map(([subName, products], subIndex) => {
              const isFirstSub = subIndex === 0;
              return products.map((entry, productIndex) => {
                const title = displayName(entry, 'products');
                const image = typeof entry.image === 'string' ? entry.image : '';
                return (
                  <tr key={entry.documentId ?? entry.id}>
                    <td>
                      <div className="entry-cell">
                        {image ? <img src={resolveImage(image)} alt="" /> : <span className="entry-placeholder"><PackageOpen size={17} /></span>}
                        <div><strong>{title}</strong></div>
                      </div>
                    </td>
                    {isFirstSub && productIndex === 0 && (
                      <td rowSpan={Array.from(subGroups.values()).reduce((sum, arr) => sum + arr.length, 0)} className="category-group-header">
                        <span className="category-group-name">{parentName}</span>
                      </td>
                    )}
                    <td><span className="subcategory-label">{subName}</span></td>
                    <td>{formatPrice(typeof entry.originalPriceCents === 'number' ? entry.originalPriceCents : entry.priceCents)}</td>
                    <td>{isOnPromotion(entry) ? <strong className="promo-price">{formatPrice(entry.priceCents)}</strong> : <span className="muted-cell">—</span>}</td>
                    <td><span className={`status-pill ${entry.stockStatus === 'out_of_stock' ? 'status-muted' : 'status-green'}`}>{stockLabel(entry.stockStatus)}</span></td>
                    <td className="muted-cell">{formatDate(entry.createdAt)}</td>
                    <td><RowActions entry={entry} editable={editable} onView={onView} onEdit={onEdit} onDelete={onDelete} /></td>
                  </tr>
                );
              });
            });
          })}
        </tbody>
      </table>
    </div>
  );
}

function CategoryNames({ names }: { names: string[] }) {
  if (!names.length) return <span className="muted-cell">—</span>;
  return (
    <div className="category-names">
      {names.map((name) => <span className="category-name" key={name}>{name}</span>)}
    </div>
  );
}

function OrdersTable({
  orders, loading, compact = false, onView, onEdit, onDelete,
}: {
  orders: Entry[];
  loading: boolean;
  compact?: boolean;
  onView?: (entry: Entry) => void;
  onEdit?: (entry: Entry) => void;
  onDelete?: (entry: Entry) => void;
}) {
  if (loading) return <div className="table-state">Chargement des commandes…</div>;
  if (!orders.length) return <div className="table-state">Aucune commande pour le moment.</div>;
  return (
    <div className="table-scroll">
      <table className={compact ? '' : 'orders-table'}>
        <thead><tr><th>Référence</th><th>Client</th><th>Date</th><th>Montant</th><th>État</th>{!compact && <th>Actions</th>}</tr></thead>
        <tbody>{orders.map((order) => {
          const customer = order.customer && typeof order.customer === 'object'
            ? order.customer as Record<string, unknown> : {};
          const customerName = [customer.firstName, customer.lastName].filter(Boolean).join(' ');
          return (
            <tr key={order.documentId ?? order.id}>
              <td><strong className="order-reference">#{String(order.externalId ?? order.id).slice(-8)}</strong></td>
              <td>{customerName || String(customer.email ?? 'Client')}</td>
              <td className="muted-cell">{formatDate(order.createdAt)}</td>
              <td>{formatPrice(order.totalCents)}</td>
              <td><span className={`status-pill ${statusTone(order.orderStatus)}`}>{statusLabel(order.orderStatus)}</span></td>
              {!compact && onView && onEdit && onDelete && (
                <td><RowActions entry={order} editable onView={onView} onEdit={onEdit} onDelete={onDelete} /></td>
              )}
            </tr>
          );
        })}</tbody>
      </table>
      {compact && <div className="table-foot">Les commandes sont consultables depuis leur espace dédié.</div>}
    </div>
  );
}

function RowActions({
  entry, editable, onView, onEdit, onDelete,
}: {
  entry: Entry;
  editable: boolean;
  onView: (entry: Entry) => void;
  onEdit: (entry: Entry) => void;
  onDelete: (entry: Entry) => void;
}) {
  return (
    <div className="row-actions">
      <button className="row-action" title="Consulter" aria-label="Consulter" onClick={() => onView(entry)}><Eye size={15} /></button>
      {editable && <>
        <button className="row-action" title="Modifier" aria-label="Modifier" onClick={() => onEdit(entry)}><Pencil size={14} /></button>
        <button className="row-action row-action-delete" title="Supprimer" aria-label="Supprimer" onClick={() => onDelete(entry)}><Trash2 size={14} /></button>
      </>}
    </div>
  );
}

type FieldValue = string | boolean;

function EntryEditor({
  resource, entry, saving, error, onClose, onSave,
}: {
  resource: ResourceKey;
  entry?: Entry;
  saving: boolean;
  error: string;
  onClose: () => void;
  onSave: (data: Record<string, unknown>) => Promise<void>;
}) {
  const isOrder = resource === 'orders';
  const [values, setValues] = useState<Record<string, FieldValue>>(() => initialFormValues(resource, entry));
  const [jsonError, setJsonError] = useState('');
  const [categories, setCategories] = useState<Entry[]>([]);
  const [categoryError, setCategoryError] = useState('');
  const [categoriesLoading, setCategoriesLoading] = useState(resource !== 'orders');
  const [selectedCategories, setSelectedCategories] = useState(() => relationDocumentIds(entry?.categories));
  const [primaryFiles, setPrimaryFiles] = useState<File[]>([]);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const busy = saving || uploading;

  useEffect(() => {
    if (resource === 'products' || resource === 'categories') {
      getEntries('categories')
        .then((result) => setCategories(result.data))
        .catch((loadError) => setCategoryError(messageOf(loadError)))
        .finally(() => setCategoriesLoading(false));
    }
  }, [resource]);

  function setValue(name: string, value: FieldValue) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setJsonError('');
    setUploading(true);
    try {
      formData(resource, values, selectedCategories);
      const updatedValues = { ...values };
      if (primaryFiles.length) {
        const [url] = await uploadImages(primaryFiles, resource === 'categories' ? 'category' : 'product');
        updatedValues.image = url;
        setValue('image', url);
        setPrimaryFiles([]);
      }
      if (galleryFiles.length) {
        const urls = await uploadImages(galleryFiles, 'product');
        updatedValues.images = [...imageUrls(values.images), ...urls].join('\n');
        setValue('images', updatedValues.images);
        setGalleryFiles([]);
      }
      const data = formData(resource, updatedValues, selectedCategories);
      if (!entry) data.publishedAt = new Date().toISOString();
      await onSave(data);
    } catch (submitError) {
      setJsonError(messageOf(submitError));
    } finally {
      setUploading(false);
    }
  }

  const title = entry ? `Modifier ${resources[resource].singular}` : `Ajouter ${resources[resource].singular}`;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !busy) onClose();
    }}>
      <section className="editor-dialog" role="dialog" aria-modal="true" aria-labelledby="editor-title">
        <div className="editor-header">
          <div><p className="eyebrow">{isOrder ? 'Suivi des commandes' : 'Catalogue boutique'}</p><h2 id="editor-title">{title}</h2></div>
          <button className="modal-close" onClick={onClose} aria-label="Fermer" disabled={busy}><X size={18} /></button>
        </div>
        <form onSubmit={submit}>
          <fieldset className="editor-fields" disabled={busy}>
            {resource === 'products' && (
              <ProductFields
                values={values}
                setValue={setValue}
                categories={categories}
                categoryError={categoryError}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
                primaryFiles={primaryFiles}
                setPrimaryFiles={setPrimaryFiles}
                galleryFiles={galleryFiles}
                setGalleryFiles={setGalleryFiles}
              />
            )}
            {resource === 'categories' && (
              <CategoryFields
                values={values}
                setValue={setValue}
                categories={categories}
                entry={entry}
                loading={categoriesLoading}
                error={categoryError}
                primaryFiles={primaryFiles}
                setPrimaryFiles={setPrimaryFiles}
              />
            )}
            {resource === 'orders' && <OrderFields values={values} setValue={setValue} />}
          </fieldset>
          {(jsonError || error) && <div className="form-error" role="alert">{jsonError || error}</div>}
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose} disabled={busy}>Annuler</button>
            <button type="submit" className="primary-button save-button" disabled={busy || (resource === 'categories' && (categoriesLoading || Boolean(categoryError)))}>{saving ? 'Enregistrement…' : uploading ? 'Envoi des photos…' : 'Enregistrer'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}

function ProductFields({
  values, setValue, categories, categoryError, selectedCategories, setSelectedCategories,
  primaryFiles, setPrimaryFiles, galleryFiles, setGalleryFiles,
}: {
  values: Record<string, FieldValue>;
  setValue: (name: string, value: FieldValue) => void;
  categories: Entry[];
  categoryError: string;
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  primaryFiles: File[];
  setPrimaryFiles: (files: File[]) => void;
  galleryFiles: File[];
  setGalleryFiles: (files: File[]) => void;
}) {
  return <>
    <FormSection title="Informations du produit">
    <FormField label="Nom du produit" name="title" value={values.title} onChange={setValue} required />
    <FormField label="Slug" name="slug" value={values.slug} onChange={setValue} placeholder="ex. fauteuil-en-chene" />
    <FormField label="Référence externe" name="externalId" value={values.externalId} onChange={setValue} />
    <FormField label="Tags (séparés par des virgules)" name="tags" value={values.tags} onChange={setValue} />
    <FormField label="Description" name="description" value={values.description} onChange={setValue} multiline />
    </FormSection>
    <FormSection title="Prix et disponibilité">
    <FormField label="Prix (DT)" name="price" value={values.price} onChange={setValue} type="number" step="0.01" min="0" />
    <FormField label="Prix initial (DT)" name="originalPrice" value={values.originalPrice} onChange={setValue} type="number" step="0.01" min="0" />
    <label className="form-field"><span>Disponibilité</span><select value={String(values.stockStatus)} onChange={(event) => setValue('stockStatus', event.target.value)}>
      <option value="in_stock">En stock</option><option value="out_of_stock">Épuisé</option><option value="pre_order">Précommande</option>
    </select></label>
    </FormSection>
    <FormSection title="Classement">
    <div className="form-field field-wide">
      <span>Catégories et sous-catégories</span>
      {categoryError
        ? <p className="category-load-error" role="alert">{categoryError}</p>
        : <CategorySelector categories={categories} selected={selectedCategories} onChange={setSelectedCategories} />}
    </div>
    </FormSection>
    <FormSection title="Photos">
    <ImageUploadField label="Photo principale" name="image" value={values.image} setValue={setValue} files={primaryFiles} setFiles={setPrimaryFiles} />
    <ImageUploadField label="Photos de galerie" name="images" value={values.images} setValue={setValue} files={galleryFiles} setFiles={setGalleryFiles} multiple />
    </FormSection>
    <FormSection title="Référencement SEO">
    <FormField label="Titre SEO (metaTitle)" name="metaTitle" value={values.metaTitle} onChange={setValue} />
    <FormField label="Description SEO (metaDescription)" name="metaDescription" value={values.metaDescription} onChange={setValue} multiline />
    </FormSection>
  </>;
}

function imageUrls(value: FieldValue | undefined) {
  return String(value ?? '').split(/\r?\n/).map((url) => url.trim()).filter(Boolean);
}

function ImageUploadField({ label, name, value, setValue, files, setFiles, multiple = false }: {
  label: string;
  name: string;
  value: FieldValue | undefined;
  setValue: (name: string, value: FieldValue) => void;
  files: File[];
  setFiles: (files: File[]) => void;
  multiple?: boolean;
}) {
  const [previews, setPreviews] = useState<{ url: string; name: string }[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    const next = files.map((file) => ({ url: URL.createObjectURL(file), name: file.name }));
    setPreviews(next);
    return () => next.forEach((preview) => URL.revokeObjectURL(preview.url));
  }, [files]);
  const urls = imageUrls(value);
  return (
    <div className="image-upload field-wide">
      <label className="form-field">
        <span>{label}</span>
        <input type="file" accept="image/*" multiple={multiple} onChange={(event) => {
          const selected = Array.from(event.target.files ?? []);
          event.target.value = '';
          setError('');
          if (selected.some((file) => !file.type.startsWith('image/') || file.type === 'image/svg+xml')) {
            setError('Choisissez des photos au format image. Les fichiers SVG ne sont pas autorisés.');
            return;
          }
          if (selected.length) setFiles(multiple ? [...files, ...selected] : selected.slice(0, 1));
        }} />
      </label>
      <p className="image-upload-hint">Les photos seront envoyées à Strapi en cliquant sur Enregistrer.{multiple ? ' Vous pouvez en sélectionner plusieurs.' : ''}</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="image-previews">
        {(!files.length || multiple) && urls.map((url, index) => (
          <div className="image-preview" key={`${url}-${index}`}>
            <img src={resolveImage(url)} alt={`${label} ${index + 1}`} />
            <button type="button" className="row-action row-action-delete" aria-label={`Retirer ${label.toLocaleLowerCase('fr')} ${index + 1}`} onClick={() => setValue(name, urls.filter((_, i) => i !== index).join('\n'))}><Trash2 size={15} /></button>
          </div>
        ))}
        {previews.map((preview, index) => (
          <div className="image-preview image-preview-pending" key={`${preview.url}-${index}`}>
            <img src={preview.url} alt={preview.name} />
            <span title={preview.name}>À envoyer</span>
            <button type="button" className="row-action row-action-delete" aria-label={`Retirer ${preview.name}`} onClick={() => setFiles(files.filter((_, i) => i !== index))}><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
      <details className="image-url-details">
        <summary>{multiple ? 'Modifier les URLs de la galerie' : 'Utiliser une URL existante'}</summary>
        <FormField label={multiple ? 'Une URL par ligne' : 'URL de la photo'} name={name} value={value} onChange={setValue} multiline={multiple} placeholder="/uploads/photo.jpg" />
      </details>
      <p className="image-upload-hint">Après Enregistrer, les photos retirées ou remplacées seront supprimées définitivement de Strapi, même si elles sont utilisées ailleurs.</p>
    </div>
  );
}

function CategorySelector({
  categories, selected, onChange,
}: {
  categories: Entry[];
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  const records = categories.map((category) => ({
    entry: category,
    id: String(category.documentId ?? category.id),
    parentId: categoryParentId(category),
    label: recordString(category.nameFr) || recordString(category.name) || 'Catégorie sans nom',
  }));
  const ids = new Set(records.map((category) => category.id));
  const childrenByParent = new Map<string, typeof records>();

  for (const category of records) {
    if (!category.parentId || !ids.has(category.parentId)) continue;
    const children = childrenByParent.get(category.parentId) ?? [];
    children.push(category);
    childrenByParent.set(category.parentId, children);
  }

  const roots = records.filter((category) => !category.parentId || !ids.has(category.parentId));
  if (!roots.length) {
    return <p className="category-empty">Aucune catégorie disponible. Créez d’abord vos catégories.</p>;
  }

  function toggle(id: string) {
    onChange(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
  }

  return (
    <div className="category-tree">
      {roots.map((root) => (
        <div className="category-group" key={root.id}>
          <label className="category-option">
            <input type="checkbox" checked={selected.includes(root.id)} onChange={() => toggle(root.id)} />
            <span>{root.label}</span>
          </label>
          {(childrenByParent.get(root.id) ?? []).map((child) => (
            <label className="category-option category-option-child" key={child.id}>
              <input type="checkbox" checked={selected.includes(child.id)} onChange={() => toggle(child.id)} />
              <span>{child.label}</span>
            </label>
          ))}
        </div>
      ))}
    </div>
  );
}

function categoryParentId(category: Partial<Entry>) {
  const parent = relationRecords(category.parent)[0];
  if (!parent) return '';
  const id = parent.documentId ?? parent.id;
  return id == null ? '' : String(id);
}

function orderedCategories(categories: Entry[]) {
  const ids = new Set(categories.map((category) => String(category.documentId ?? category.id)));
  const childrenByParent = new Map<string, Entry[]>();
  for (const category of categories) {
    const parentId = categoryParentId(category);
    const children = childrenByParent.get(parentId) ?? [];
    children.push(category);
    childrenByParent.set(parentId, children);
  }
  const ordered: { category: Entry; depth: number }[] = [];
  const visited = new Set<string>();
  function append(category: Entry, depth: number) {
    const id = String(category.documentId ?? category.id);
    if (visited.has(id)) return;
    visited.add(id);
    ordered.push({ category, depth });
    for (const child of childrenByParent.get(id) ?? []) append(child, depth + 1);
  }
  for (const category of categories) {
    const parentId = categoryParentId(category);
    if (!ids.has(parentId)) append(category, parentId ? 1 : 0);
  }
  for (const category of categories) append(category, 0);
  return ordered;
}

function CategoryFields({ values, setValue, categories, entry, loading, error, primaryFiles, setPrimaryFiles }: {
  values: Record<string, FieldValue>;
  setValue: (name: string, value: FieldValue) => void;
  categories: Entry[];
  entry?: Entry;
  loading: boolean;
  error: string;
  primaryFiles: File[];
  setPrimaryFiles: (files: File[]) => void;
}) {
  const excluded = new Set<string>();
  if (entry) excluded.add(String(entry.documentId ?? entry.id));
  let changed = true;
  while (changed) {
    changed = false;
    for (const category of categories) {
      const id = String(category.documentId ?? category.id);
      if (!excluded.has(id) && excluded.has(categoryParentId(category))) {
        excluded.add(id);
        changed = true;
      }
    }
  }
  const options = categories.filter((category) => !excluded.has(String(category.documentId ?? category.id)));
  const orderedOptions = orderedCategories(options);
  return <>
    <FormSection title="Informations de la catégorie">
    <FormField label="Nom" name="name" value={values.name} onChange={setValue} required />
    <FormField label="Nom français" name="nameFr" value={values.nameFr} onChange={setValue} />
    <FormField label="Slug" name="slug" value={values.slug} onChange={setValue} placeholder="ex. salle-a-manger" />
    <FormField label="Référence externe" name="externalId" value={values.externalId} onChange={setValue} />
    <FormField label="Description" name="description" value={values.description} onChange={setValue} multiline />
    </FormSection>
    <FormSection title="Classement et visibilité">
    <label className="form-field field-wide">
      <span>Catégorie parente</span>
      <select value={String(values.parent ?? '')} disabled={loading || Boolean(error)} onChange={(event) => setValue('parent', event.target.value)}>
        <option value="">{loading ? 'Chargement des catégories…' : 'Aucune — catégorie principale'}</option>
        {orderedOptions.map(({ category, depth }) => (
          <option key={category.documentId ?? category.id} value={String(category.documentId ?? category.id)}>
            {`${'\u00a0\u00a0\u00a0\u00a0'.repeat(depth)}${depth ? '↳ ' : ''}${recordString(category.nameFr) || category.name || 'Catégorie sans nom'}`}
          </option>
        ))}
      </select>
    </label>
    {error && <p className="category-load-error field-wide" role="alert">{error}</p>}
    <FormField label="Ordre d’affichage" name="sortOrder" value={values.sortOrder} onChange={setValue} type="number" step="1" />
    <label className="checkbox-field"><input type="checkbox" checked={Boolean(values.isActive)} onChange={(event) => setValue('isActive', event.target.checked)} /><span>Catégorie active</span></label>
    </FormSection>
    <FormSection title="Photo">
    <ImageUploadField label="Photo de catégorie" name="image" value={values.image} setValue={setValue} files={primaryFiles} setFiles={setPrimaryFiles} />
    </FormSection>
    <FormSection title="Référencement SEO">
    <FormField label="Titre SEO (metaTitle)" name="metaTitle" value={values.metaTitle} onChange={setValue} />
    <FormField label="Description SEO (metaDescription)" name="metaDescription" value={values.metaDescription} onChange={setValue} multiline />
    </FormSection>
  </>;
}

function OrderFields({ values, setValue }: { values: Record<string, FieldValue>; setValue: (name: string, value: FieldValue) => void }) {
  return <>
    <FormSection title="Commande">
    <FormField label="Référence" name="externalId" value={values.externalId} onChange={setValue} required />
    <label className="form-field"><span>État de la commande</span><select value={String(values.orderStatus)} onChange={(event) => setValue('orderStatus', event.target.value)}>
      <option value="pending">En attente</option><option value="confirmed">Confirmée</option><option value="processing">En préparation</option><option value="shipped">Expédiée</option><option value="delivered">Livrée</option><option value="cancelled">Annulée</option>
    </select></label>
    <FormField label="Moyen de paiement" name="paymentMethod" value={values.paymentMethod} onChange={setValue} />
    </FormSection>
    <StructuredOrderField label="Client et adresse" name="customer" value={values.customer} setValue={setValue} />
    <StructuredOrderField label="Livraison" name="shipping" value={values.shipping} setValue={setValue} />
    <StructuredOrderField label="Articles commandés" name="items" value={values.items} setValue={setValue} />
    <FormSection title="Montants">
    <FormField label="Sous-total (DT)" name="subtotal" value={values.subtotal} onChange={setValue} type="number" step="0.01" min="0" />
    <FormField label="Total (DT)" name="total" value={values.total} onChange={setValue} type="number" step="0.01" min="0" />
    <p className="form-section-note field-wide">Les montants restent saisis manuellement : modifier un article ne recalcule pas le total.</p>
    </FormSection>
    <StructuredOrderField label="Historique des états" name="statusHistory" value={values.statusHistory} setValue={setValue} />
  </>;
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <fieldset className="form-section field-wide">
    <legend>{title}</legend>
    <div className="form-section-fields">{children}</div>
  </fieldset>;
}

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
type OrderJsonKey = 'customer' | 'shipping' | 'items' | 'statusHistory';

const orderJsonDefaults: Record<OrderJsonKey, JsonValue> = {
  customer: { fullName: '', email: '', phone: '', shippingAddress: '', comment: '' },
  shipping: { method: '', amountCents: 0 },
  items: [],
  statusHistory: [],
};
const orderArrayDefaults: Partial<Record<OrderJsonKey, JsonValue>> = {
  items: { name: '', quantity: 1, priceCents: 0, productId: '', image: '', url: '' },
  statusHistory: { status: 'pending', date: '', comment: '' },
};
const orderFieldLabels: Record<string, string> = {
  fullName: 'Nom complet', firstName: 'Prénom', lastName: 'Nom', email: 'Email',
  phone: 'Téléphone', shippingAddress: 'Adresse de livraison', comment: 'Commentaire',
  method: 'Mode de livraison', amountCents: 'Frais de livraison (DT)',
  name: 'Nom', title: 'Nom', quantity: 'Quantité', priceCents: 'Prix unitaire (DT)',
  productId: 'Référence produit', id: 'Identifiant', image: 'Photo (URL)', url: 'Lien',
  status: 'État', orderStatus: 'État', date: 'Date', timestamp: 'Date',
  createdAt: 'Date de création', updatedAt: 'Date de modification', note: 'Note',
  address: 'Adresse', street: 'Rue', city: 'Ville', postalCode: 'Code postal', country: 'Pays',
};

function parseOrderJson(value: FieldValue | undefined, name: OrderJsonKey): JsonValue {
  let parsed: JsonValue;
  try {
    parsed = JSON.parse(String(value ?? '') || JSON.stringify(orderJsonDefaults[name]));
  } catch {
    throw new Error(`Le champ « ${name} » contient un JSON invalide.`);
  }
  const expectsArray = name === 'items' || name === 'statusHistory';
  if (expectsArray ? !Array.isArray(parsed) : !parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`Le champ « ${name} » doit contenir ${expectsArray ? 'une liste' : 'un objet'}.`);
  }
  return parsed;
}

function StructuredOrderField({ label, name, value, setValue }: {
  label: string;
  name: OrderJsonKey;
  value?: FieldValue;
  setValue: (name: string, value: FieldValue) => void;
}) {
  let data: JsonValue = null;
  let error = '';
  try {
    data = parseOrderJson(value, name);
  } catch (parseError) {
    error = messageOf(parseError);
  }
  const defaults = orderJsonDefaults[name];
  const fields = data && !Array.isArray(data) && typeof data === 'object'
    && defaults && !Array.isArray(defaults) && typeof defaults === 'object'
    ? { ...defaults, ...data } : data;
  return <FormSection title={label}>
    {error ? <p className="form-error field-wide" role="alert">{error} Corrigez les données dans le mode avancé ci-dessous.</p>
      : <OrderJsonEditor value={fields} fieldKey={name} label={label} arrayDefault={orderArrayDefaults[name]}
        onChange={(next) => setValue(name, JSON.stringify(next, null, 2))} />}
    <details className="order-json-advanced field-wide" open={error ? true : undefined}>
      <summary>Données JSON avancées</summary>
      <FormField label={`${label} (JSON)`} name={name} value={value} onChange={setValue} multiline />
    </details>
  </FormSection>;
}

function OrderJsonEditor({ value, fieldKey, label, onChange, arrayDefault }: {
  value: JsonValue;
  fieldKey: string;
  label: string;
  onChange: (value: JsonValue) => void;
  arrayDefault?: JsonValue;
}) {
  if (Array.isArray(value)) {
    return <div className="order-list field-wide">
      {!value.length && <p className="form-section-note">Aucun élément pour le moment.</p>}
      {value.map((item, index) => <div className="order-list-item" key={index}>
        <div className="order-item-heading">
          <strong>{fieldKey === 'items' ? 'Article' : fieldKey === 'statusHistory' ? 'Événement' : label} {index + 1}
            {item && typeof item === 'object' && !Array.isArray(item) && typeof item.name === 'string' && item.name ? ` : ${item.name}` : ''}
          </strong>
          <button type="button" className="row-action row-action-delete" aria-label={`Retirer ${label.toLocaleLowerCase('fr')} ${index + 1}`}
            onClick={() => onChange(value.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
        </div>
        <div className="form-section-fields">
          <OrderJsonEditor value={item} fieldKey={`${fieldKey}-${index}`} label={label}
            onChange={(next) => onChange(value.map((entry, i) => i === index ? next : entry))} />
        </div>
      </div>)}
      <button type="button" className="secondary-button order-add-button"
        onClick={() => onChange([...value, structuredClone(arrayDefault ?? '')])}>
        <Plus size={15} /> {fieldKey === 'items' ? 'Ajouter un article' : fieldKey === 'statusHistory' ? 'Ajouter un événement' : 'Ajouter un élément'}
      </button>
    </div>;
  }
  if (value && typeof value === 'object') {
    return <div className="order-object-fields field-wide">
      {!['customer', 'shipping'].includes(fieldKey) && !/^(items|statusHistory)-\d+$/.test(fieldKey)
        && <h4 className="order-nested-heading field-wide">{label}</h4>}
      {Object.entries(value).map(([key, item]) => <OrderJsonEditor key={key} value={item} fieldKey={key}
        label={key === 'name' && fieldKey.startsWith('items-') ? 'Nom de l’article' : orderFieldLabels[key] ?? key}
        onChange={(next) => onChange({ ...value, [key]: next })} />)}
    </div>;
  }
  if (typeof value === 'number') {
    return <OrderNumberField label={label} fieldKey={fieldKey} value={value} onChange={onChange} />;
  }
  if (typeof value === 'boolean') {
    return <label className="checkbox-field"><input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} /><span>{label}</span></label>;
  }
  if (value === null) {
    return <div className="form-field"><span>{label}</span><button type="button" className="secondary-button" onClick={() => onChange('')}>Renseigner</button></div>;
  }
  if (fieldKey === 'status' || fieldKey === 'orderStatus') {
    const states = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
    return <label className="form-field"><span>{label}</span><select value={value} onChange={(event) => onChange(event.target.value)}>
      {!states.includes(value) && <option value={value}>{value || 'Choisir un état'}</option>}
      {states.map((status) => <option key={status} value={status}>{statusLabel(status)}</option>)}
    </select></label>;
  }
  return <FormField label={label} name={fieldKey} value={value} onChange={(_, next) => onChange(String(next))}
    multiline={['shippingAddress', 'address', 'comment', 'note'].includes(fieldKey)}
    type={fieldKey === 'email' ? 'email' : fieldKey === 'phone' ? 'tel' : 'text'} />;
}

function OrderNumberField({ label, fieldKey, value, onChange }: {
  label: string; fieldKey: string; value: number; onChange: (value: JsonValue) => void;
}) {
  const cents = fieldKey.endsWith('Cents');
  const [raw, setRaw] = useState(() => String(cents ? value / 100 : value));
  useEffect(() => { setRaw(String(cents ? value / 100 : value)); }, [value, cents]);
  return <label className="form-field"><span>{label}</span>
    <input type="number" required value={raw} step={fieldKey === 'quantity' ? '1' : cents ? '0.01' : 'any'}
      min={fieldKey === 'quantity' ? '1' : cents ? '0' : undefined} onChange={(event) => {
        setRaw(event.target.value);
        const amount = event.target.valueAsNumber;
        if (event.target.validity.valid && Number.isFinite(amount)) onChange(cents ? Math.round(amount * 100) : amount);
      }} />
  </label>;
}

function FormField({
  label, name, value, onChange, required, type = 'text', step, min, placeholder, multiline = false,
}: {
  label: string;
  name: string;
  value?: FieldValue;
  onChange: (name: string, value: FieldValue) => void;
  required?: boolean;
  type?: string;
  step?: string;
  min?: string;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <label className={`form-field ${multiline ? 'field-wide' : ''}`}>
      <span>{label}{required && <i> *</i>}</span>
      {multiline
        ? <textarea value={String(value ?? '')} onChange={(event) => onChange(name, event.target.value)} rows={3} />
        : <input type={type} step={step} min={min} required={required} value={String(value ?? '')} onChange={(event) => onChange(name, event.target.value)} placeholder={placeholder} />}
    </label>
  );
}

function EntryDetails({ entry, resource, onClose }: { entry: Entry; resource: ResourceKey; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="details-dialog" role="dialog" aria-modal="true" aria-labelledby="details-title">
        <div className="editor-header"><div><p className="eyebrow">Fiche complète</p><h2 id="details-title">{displayName(entry, resource)}</h2></div>
          <button className="modal-close" onClick={onClose} aria-label="Fermer"><X size={18} /></button></div>
        <pre className="details-json">{JSON.stringify(entry, null, 2)}</pre>
        <div className="modal-actions"><button className="primary-button save-button" onClick={onClose}>Fermer</button></div>
      </section>
    </div>
  );
}

function initialFormValues(resource: ResourceKey, entry?: Entry): Record<string, FieldValue> {
  const data: Partial<Entry> = entry ?? {};
  const value = (key: string) => data[key] == null ? '' : String(data[key]);
  if (resource === 'products') return {
    title: value('title'), slug: value('slug'), externalId: value('externalId'),
    price: centsToEuros(data.priceCents), originalPrice: centsToEuros(data.originalPriceCents),
    stockStatus: value('stockStatus') || 'in_stock', image: value('image'),
    images: Array.isArray(data.images) ? data.images.join('\n') : '',
    tags: Array.isArray(data.tags) ? data.tags.join(', ') : '',
    description: value('description'),
    metaTitle: value('metaTitle'),
    metaDescription: value('metaDescription'),
  };
  if (resource === 'categories') return {
    name: value('name'), nameFr: value('nameFr'), slug: value('slug'),
    parent: categoryParentId(data),
    externalId: value('externalId'), sortOrder: value('sortOrder') || '0',
    image: value('image'), description: value('description'), isActive: data.isActive !== false,
    metaTitle: value('metaTitle'), metaDescription: value('metaDescription'),
  };
  return {
    externalId: value('externalId'), orderStatus: value('orderStatus') || 'pending',
    paymentMethod: value('paymentMethod'), subtotal: centsToEuros(data.subtotalCents),
    total: centsToEuros(data.totalCents), customer: jsonText(data.customer, {}),
    shipping: jsonText(data.shipping, {}), items: jsonText(data.items, []),
    statusHistory: jsonText(data.statusHistory, []),
  };
}

function centsToEuros(cents: unknown) {
  return typeof cents === 'number' ? (cents / 100).toFixed(2) : '';
}

function jsonText(value: unknown, fallback: unknown) {
  return JSON.stringify(value ?? fallback, null, 2);
}

function formData(resource: ResourceKey, values: Record<string, FieldValue>, selectedCategories: string[]): Record<string, unknown> {
  const optionalString = (name: string) => {
    const value = String(values[name] ?? '').trim();
    return value || null;
  };
  const euros = (name: string) => {
    const raw = String(values[name] ?? '').trim();
    if (!raw) return null;
    const amount = Number(raw);
    if (!Number.isFinite(amount) || amount < 0) throw new Error(`Le champ « ${name} » doit être un montant valide.`);
    return Math.round(amount * 100);
  };

  if (resource === 'products') return {
    title: String(values.title ?? '').trim(),
    slug: optionalString('slug'),
    externalId: optionalString('externalId'),
    description: optionalString('description'),
    metaTitle: optionalString('metaTitle'),
    metaDescription: optionalString('metaDescription'),
    image: optionalString('image'),
    images: imageUrls(values.images),
    priceCents: euros('price'),
    originalPriceCents: euros('originalPrice'),
    stockStatus: values.stockStatus,
    tags: String(values.tags ?? '').split(',').map((tag) => tag.trim()).filter(Boolean),
    categories: { set: selectedCategories },
  };
  if (resource === 'categories') return {
    name: String(values.name ?? '').trim(),
    nameFr: optionalString('nameFr'),
    parent: optionalString('parent'),
    slug: optionalString('slug'),
    externalId: optionalString('externalId'),
    description: optionalString('description'),
    metaTitle: optionalString('metaTitle'),
    metaDescription: optionalString('metaDescription'),
    image: optionalString('image'),
    sortOrder: Number(values.sortOrder || 0),
    isActive: Boolean(values.isActive),
  };
  return {
    externalId: String(values.externalId ?? '').trim(),
    orderStatus: values.orderStatus,
    paymentMethod: optionalString('paymentMethod'),
    subtotalCents: euros('subtotal'),
    totalCents: euros('total'),
    customer: parseOrderJson(values.customer, 'customer'),
    shipping: parseOrderJson(values.shipping, 'shipping'),
    items: parseOrderJson(values.items, 'items'),
    statusHistory: parseOrderJson(values.statusHistory, 'statusHistory'),
  };
}

function displayName(entry: Entry, resource: ResourceKey) {
  if (resource === 'products') return entry.title ?? 'Produit sans nom';
  if (resource === 'categories') return entry.name ?? 'Catégorie sans nom';
  if (resource === 'orders') return String(entry.externalId ?? `Commande ${entry.id}`);
  return String(entry.aboutTitle ?? entry.productId ?? `Détail ${entry.id}`);
}

function relationDocumentIds(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((relation) => relationDocumentIds(relation));
  }
  if (!value || typeof value !== 'object') return [];
  const relation = value as { documentId?: unknown; id?: unknown; data?: unknown };
  if (relation.documentId != null) return [String(relation.documentId)];
  if (relation.id != null) return [String(relation.id)];
  return relationDocumentIds(relation.data);
}

function productCategoryNames(value: unknown) {
  const categories = relationRecords(value);
  const parents = new Set<string>();
  const subcategories = new Set<string>();

  for (const category of categories) {
    const name = recordString(category.nameFr) || recordString(category.name);
    if (!name) continue;

    const parent = relationRecords(category.parent)[0];
    const parentName = parent && (recordString(parent.nameFr) || recordString(parent.name));
    if (parentName) {
      parents.add(parentName);
      subcategories.add(name);
    } else {
      parents.add(name);
    }
  }

  return { categories: [...parents], subcategories: [...subcategories] };
}

function relationRecords(value: unknown): Record<string, unknown>[] {
  if (Array.isArray(value)) return value.flatMap(relationRecords);
  if (!value || typeof value !== 'object') return [];

  const record = value as Record<string, unknown>;
  if ('data' in record) return relationRecords(record.data);

  const attributes = record.attributes;
  return attributes && typeof attributes === 'object'
    ? [{ ...(attributes as Record<string, unknown>), id: record.id, documentId: record.documentId }]
    : [record];
}

function recordString(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : '';
}

function isOnPromotion(entry: Entry) {
  return typeof entry.priceCents === 'number'
    && typeof entry.originalPriceCents === 'number'
    && entry.priceCents < entry.originalPriceCents;
}

function resolveImage(image: string) {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return image.startsWith('/') ? image : `/${image}`;
}

function formatPrice(cents?: number) {
  if (typeof cents !== 'number') return '—';
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}

function formatDate(value?: string) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(date);
}

function stockLabel(value?: string) {
  if (value === 'out_of_stock') return 'Épuisé';
  if (value === 'pre_order') return 'Précommande';
  return value === 'in_stock' ? 'En stock' : 'Non renseigné';
}

function statusLabel(value?: string) {
  const labels: Record<string, string> = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    processing: 'En préparation',
    shipped: 'Expédiée',
    delivered: 'Livrée',
    cancelled: 'Annulée',
  };
  return value ? labels[value] ?? value : 'Non renseigné';
}

function statusTone(value?: string) {
  if (value === 'delivered' || value === 'confirmed') return 'status-green';
  if (value === 'cancelled') return 'status-muted';
  return 'status-sand';
}

export default App;
