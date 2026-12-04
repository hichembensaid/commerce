// Valeurs publiques uniquement : tout ce fichier est visible dans le navigateur. Aucun secret ni token ici.
export const environment = {
  production: true,
  /** Même origine que le site : le reverse proxy (nginx) route /api et /uploads vers Strapi. */
  apiUrl: '/api',
  mediaUrl: '',
};
