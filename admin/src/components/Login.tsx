import { useState } from 'react';
import { Leaf, LockKeyhole } from 'lucide-react';
import { login, type AdminUser } from '../api';
import { messageOf } from '../utils';

export default function Login({ onLogin }: { onLogin: (user: AdminUser) => void }) {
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
          <input id="identifier" autoComplete="username" required value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="nom@boutique.fr" />
          <div className="password-label"><label htmlFor="password">Mot de passe</label></div>
          <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Votre mot de passe" />
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="primary-button login-submit" disabled={loading}>{loading ? 'Connexion…' : 'Se connecter'}</button>
          <div className="login-security"><LockKeyhole size={13} /> Connexion sécurisée par Strapi</div>
        </form>
      </section>
    </main>
  );
}
