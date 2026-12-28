// Constantes publiques du site, fournies ou validées par Wesley.
export const SITE_NAME = 'Wesley Domingo';

export const profiles = {
  github: 'https://github.com/Wesley-dmg',
  linkedin: 'https://www.linkedin.com/in/wesleydomingo/',
  upwork: 'https://www.upwork.com/freelancers/~01fb66d226353e2577',
  codeur: 'https://www.codeur.com/-wesleydmg01',
  codeurSecond: 'https://www.codeur.com/-wesleyd',
} as const;

/** Société de Wesley, liée en pied de page (chaque site renvoie vers l'autre). */
export const companyUrl = 'https://dmg-corporate.github.io';

export const contact = {
  // WhatsApp validé par Wesley (15/12/2026). À tester sur un téléphone avant la mise en ligne.
  whatsapp: '+229 01 97 06 44 33',
  // Adresse e-mail publique, affichage validé par Wesley (15/12/2026) ; adresse sans point, celle du CV, confirmée le 19/12/2026. Vide = bouton masqué.
  email: 'wesleydmg@yahoo.com',
} as const;

/** Point d'envoi du formulaire (Formspree ou Web3Forms) : variable PUBLIC_, jamais de valeur dans le dépôt. */
export const web3formsKey: string = import.meta.env.PUBLIC_WEB3FORMS_KEY || '';
/** Une clé Web3Forms suffit : l'adresse d'envoi est alors connue. */
export const formEndpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT || (web3formsKey ? 'https://api.web3forms.com/submit' : '');
