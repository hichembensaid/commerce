import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Eye, Leaf, Pencil, Plus, Search, Trash2, X, PackageOpen, Shapes, ClipboardList } from 'lucide-react';
import { createEntry, deleteEntry, getEntries, getOverview, resources, updateEntry, uploadImages, type Entry, type ResourceKey } from '../api';
import { messageOf } from '../utils';
import OrdersTable from './OrdersTable';

type ViewKey = 'overview' | ResourceKey;

export function Overview({ onNavigate }: { onNavigate: (view: ViewKey) => void }) {
  const [data, setData] = useState<[Entry[], Entry[], Entry[]] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getOverview().then(setData).catch((loadError) => setError(messageOf(loadError)));
  }, []);

  const [products, categories, orders] = data ?? [[], [], []];
  const totalRevenue = orders.reduce((total, order) => total + (order.totalCents ?? 0), 0);
  const latestOrders = [...orders].sort(compareOrdersNewestFirst).slice(0, 5);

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

function compareOrdersNewestFirst(a: Entry, b: Entry) {
  const timestamp = (entry: Entry) => {
    const value = entry.createdAt ?? entry.updatedAt;
    const date = typeof value === 'string' ? new Date(value).getTime() : 0;
    return Number.isNaN(date) ? 0 : date;
  };
  const timeDifference = timestamp(b) - timestamp(a);
  if (timeDifference !== 0) return timeDifference;
  const idOf = (entry: Entry) => typeof entry.documentId === 'string'
    ? entry.documentId
    : String(entry.id ?? '');
  return idOf(b).localeCompare(idOf(a), undefined, { numeric: true });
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

export default function ResourceManager({ resource }: { resource: ResourceKey }) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [selected, setSelected] = useState<Entry | null>(null);
  const [editing, setEditing] = useState<Entry | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Entry | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    getEntries(resource).then(setEntries).catch((loadError) => setError(messageOf(loadError)));
  }, [resource]);

  async function refreshEntries() {
    const updatedEntries = await getEntries(resource);
    setEntries(updatedEntries);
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
    const matching = (entries ?? []).filter((entry) => {
      const name = displayName(entry, resource).toLocaleLowerCase('fr');
      const matchesQuery = name.includes(query.toLocaleLowerCase('fr'));
      const matchesStatus = resource !== 'orders' || statusFilter === 'all' || entry.orderStatus === statusFilter;
      return matchesQuery && matchesStatus;
    });
    return resource === 'orders' ? [...matching].sort(compareOrdersNewestFirst) : matching;
  }, [entries, query, resource, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pagedEntries = resource === 'orders'
    ? filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : filtered;

  useEffect(() => setPage(1), [query, statusFilter, resource]);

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
          {resource === 'orders' && (
            <select className="status-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filtrer par statut">
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="confirmed">Confirmée</option>
              <option value="processing">En préparation</option>
              <option value="shipped">Expédiée</option>
              <option value="delivered">Livrée</option>
              <option value="cancelled">Annulée</option>
            </select>
          )}
        </div>
        {resource === 'orders' ? (
          <OrdersTable
            orders={pagedEntries}
            loading={!entries && !error}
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
        {resource === 'orders' && filtered.length > 0 && (
          <div className="pagination-controls" aria-label="Pagination des commandes">
            <span>{(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filtered.length)} sur {filtered.length}</span>
            <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage === 1}>Précédent</button>
            <span>Page {currentPage} / {pageCount}</span>
            <button type="button" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={currentPage === pageCount}>Suivant</button>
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

function CategoryNames({ names }: { names: string[] }) {
  if (!names.length) return <span className="muted-cell">—</span>;
  return (
    <div className="category-names">
      {names.map((name) => <span className="category-name" key={name}>{name}</span>)}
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
        .then(setCategories)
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
            {resource === 'orders' && <OrderFields values={values} setValue={setValue} entry={entry} />}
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

function OrderFields({ values, setValue, entry }: { values: Record<string, FieldValue>; setValue: (name: string, value: FieldValue) => void; entry?: Entry }) {
  const customer = parseDisplayObject(values.customer);
  const shipping = parseDisplayObject(values.shipping);
  const items = parseDisplayArray(values.items);

  const shippingAddress = firstText(customer, ['shippingAddress', 'address']);
  const shippingMode = firstText(shipping, ['method', 'name', 'mode']);
  const history = normalizeStatusHistory(entry?.statusHistory, entry);

  return <>
    <section className="order-status-block field-wide">
      <label className="form-field">
        <span>Statut de la commande</span>
        <select className="order-status-select" value={String(values.orderStatus)} onChange={(event) => setValue('orderStatus', event.target.value)}>
          <option value="pending">En attente</option>
          <option value="confirmed">Confirmée</option>
          <option value="processing">En préparation</option>
          <option value="shipped">Expédiée</option>
          <option value="delivered">Livrée</option>
          <option value="cancelled">Annulée</option>
        </select>
      </label>
    </section>

    <section className="order-card field-wide">
      <h3>Informations commande</h3>
      <div className="order-description-grid">
        <OrderDescription label="Référence" value={values.externalId} />
        <OrderDescription label="Paiement" value={values.paymentMethod} />
      </div>
    </section>

    <section className="order-card field-wide">
      <h3>Client</h3>
      <div className="order-description-grid">
        <OrderDescription label="Nom" value={firstText(customer, ['fullName', 'name'])} />
        <OrderDescription label="Email" value={firstText(customer, ['email'])} />
        <OrderDescription label="Téléphone" value={firstText(customer, ['phone', 'telephone'])} />
        <OrderDescription label="Adresse" value={shippingAddress} />
      </div>
    </section>

    <section className="order-card field-wide">
      <h3>Livraison</h3>
      <OrderDescription label="Mode de livraison" value={shippingMode} />
    </section>

    <section className="order-card field-wide">
      <h3>Articles</h3>
      <div className="order-items-summary">
        {items.length ? items.map((item, index) => {
          const name = firstText(item, ['name', 'title']) || `Article ${index + 1}`;
          const quantity = firstText(item, ['quantity']);
          const price = itemPrice(item);
          return <div className="order-item-summary" key={index}>
            <strong>{name}</strong>
            <span>{quantity !== '—' ? `Quantité : ${quantity}` : ''}{quantity !== '—' && price ? ' · ' : ''}{price}</span>
          </div>;
        }) : <p className="form-section-note">Aucun article.</p>}
      </div>
    </section>

    <section className="order-card field-wide">
      <h3>Montants</h3>
      <div className="order-description-grid">
        <OrderDescription label="Sous-total" value={values.subtotal ? `${values.subtotal} DT` : '—'} />
        <OrderDescription label="Total" value={values.total ? `${values.total} DT` : '—'} />
      </div>
    </section>

    <section className="order-card order-history field-wide">
      <h3>Historique des états</h3>
      {history.length ? (
        <ol className="order-history-list">
          {history.map((item, index) => (
            <li key={`${item.date}-${item.status}-${index}`}>
              <time>{item.date ? formatStatusDate(item.date) : 'Date non renseignée'}</time>
              <span className="status-pill status-green">
                {item.from ? `${statusLabel(item.from)} → ${statusLabel(item.status)}` : statusLabel(item.status)}
              </span>
            </li>
          ))}
        </ol>
      ) : <p className="form-section-note">Aucun historique disponible.</p>}
    </section>
  </>;
}

type StatusHistoryItem = { from: string; status: string; date: string };

function normalizeStatusHistory(value: unknown, entry?: Entry): StatusHistoryItem[] {
  let raw: unknown = value;
  if (typeof raw === 'string') {
    try { raw = JSON.parse(raw); } catch { raw = null; }
  }

  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const object = raw as Record<string, unknown>;
    raw = 'data' in object ? object.data : object;
  }
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const object = raw as Record<string, unknown>;
    if ('attributes' in object) raw = object.attributes;
  }
  if (!Array.isArray(raw)) raw = [];

  const items = (raw as unknown[]).flatMap((item): StatusHistoryItem[] => {
    if (!item || typeof item !== 'object') return [];
    let record = item as Record<string, unknown>;
    if ('attributes' in record && record.attributes && typeof record.attributes === 'object') {
      record = record.attributes as Record<string, unknown>;
    }

    const status = typeof record.status === 'string'
      ? record.status
      : typeof record.orderStatus === 'string'
        ? record.orderStatus
        : typeof record.state === 'string'
          ? record.state
          : typeof record.label === 'string'
            ? record.label
            : '';
    const date = typeof record.at === 'string'
      ? record.at
      : typeof record.date === 'string'
        ? record.date
        : typeof record.createdAt === 'string'
          ? record.createdAt
          : typeof record.updatedAt === 'string'
            ? record.updatedAt
            : typeof record.timestamp === 'string'
              ? record.timestamp
              : '';
    const from = typeof record.from === 'string' ? record.from.trim() : '';
    return status.trim() ? [{ from, status: status.trim(), date }] : [];
  });

  if (!items.length && entry?.orderStatus?.trim()) {
    items.push({
      from: '',
      status: entry.orderStatus.trim(),
      date: entry.updatedAt || entry.createdAt || '',
    });
  }

  return items.sort((a, b) => {
    const left = a.date ? new Date(a.date).getTime() : 0;
    const right = b.date ? new Date(b.date).getTime() : 0;
    return (Number.isNaN(left) ? 0 : left) - (Number.isNaN(right) ? 0 : right);
  });
}

function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending: 'En attente', confirmed: 'Confirmée', processing: 'En préparation',
    shipped: 'Expédiée', delivered: 'Livrée', cancelled: 'Annulée',
  };
  return labels[status] || status;
}

function formatStatusDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

function parseDisplayObject(value: FieldValue | undefined): Record<string, unknown> {
  try {
    const parsed = JSON.parse(String(value ?? '{}'));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {};
  } catch {
    return {};
  }
}

function parseDisplayArray(value: FieldValue | undefined): Record<string, unknown>[] {
  try {
    const parsed = JSON.parse(String(value ?? '[]'));
    return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item === 'object') as Record<string, unknown>[] : [];
  } catch {
    return [];
  }
}

function firstText(record: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
    if (typeof value === 'number') return String(value);
  }
  return '—';
}

function itemPrice(item: Record<string, unknown>): string {
  const cents = typeof item.priceCents === 'number' ? item.priceCents : undefined;
  const price = typeof item.price === 'number' ? item.price : undefined;
  if (typeof cents === 'number') return `${(cents / 100).toFixed(2)} DT`;
  if (typeof price === 'number') return `${price.toFixed(2)} DT`;
  return '';
}

function OrderDescription({ label, value }: { label: string; value?: FieldValue }) {
  return <dl className="order-description">
    <dt>{label}</dt>
    <dd>{String(value ?? '—') || '—'}</dd>
  </dl>;
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <fieldset className="form-section field-wide">
    <legend>{title}</legend>
    <div className="form-section-fields">{children}</div>
  </fieldset>;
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
    orderStatus: values.orderStatus,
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
  const dinars = cents / 100;
  const hasFraction = cents % 100 !== 0;
  return `${new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(dinars)} DT`;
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

