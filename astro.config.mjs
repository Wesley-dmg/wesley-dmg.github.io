import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { isIndexablePathname } from './src/utils/blog-waves.ts';

// Dépôt `wesley-dmg.github.io` = site « utilisateur » GitHub Pages, servi à la racine :
// https://wesley-dmg.github.io/ (pas de préfixe). Si le site passe un jour sous un préfixe,
// mettre BASE à '/nom' : tous les liens passent par ces valeurs.
const BASE = '';

// Point d'envoi du formulaire de contact (URL publique, jamais un secret) : seule origine externe
// autorisée par la CSP, et seulement pour `form-action` et `connect-src`. Vide = aucune origine ajoutée.
const publicEnv = loadEnv('production', process.cwd(), 'PUBLIC_');
const web3formsKey = process.env.PUBLIC_WEB3FORMS_KEY || publicEnv.PUBLIC_WEB3FORMS_KEY || '';
// Une clé Web3Forms suffit : l'adresse d'envoi est alors connue.
const formEndpoint = process.env.PUBLIC_FORM_ENDPOINT || publicEnv.PUBLIC_FORM_ENDPOINT || (web3formsKey ? 'https://api.web3forms.com/submit' : '');
let formOrigin = '';
if (formEndpoint) {
  try {
    const url = new URL(formEndpoint);
    if (url.protocol === 'https:') formOrigin = url.origin;
    else console.warn('[csp] PUBLIC_FORM_ENDPOINT doit être en https : origine ignorée.');
  } catch {
    console.warn("[csp] PUBLIC_FORM_ENDPOINT n'est pas une URL valide : origine ignorée.");
  }
}
const formSources = formOrigin ? ` ${formOrigin}` : '';

/** Date `updated` (ou `date`) d'un article, lue dans son fichier. */
function blogLastmod(pathname) {
  const match = pathname.match(/\/(en|fr)\/blog\/([a-z0-9-]+)\/$/);
  if (!match) return undefined;
  const file = `./src/content/blog/${match[1]}/${match[2]}.md`;
  if (!existsSync(file)) return undefined;
  const text = readFileSync(file, 'utf8');
  const found = text.match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m) ?? text.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
  return found ? found[1] : undefined;
}

/** Écrit /hors-ligne-<langue>.json : les pages (avec une empreinte) et les fichiers que public/sw.js garde hors connexion. */
const offlineLists = {
  name: 'listes-hors-ligne',
  hooks: {
    'astro:build:done': ({ dir, pages }) => {
      const files = readdirSync(new URL('_astro/', dir))
        .filter((name) => /\.(css|js)$/.test(name) || (/\.woff2$/.test(name) && !/-(latin-ext|cyrillic|greek|vietnamese)/.test(name)))
        .map((name) => `/_astro/${name}`);
      for (const lang of ['fr', 'en']) {
        const list = pages.filter(({ pathname }) => pathname.startsWith(`${lang}/`)).map(({ pathname }) => {
          const html = readFileSync(new URL(`${pathname}index.html`, dir));
          return [`/${pathname}`, createHash('sha256').update(html).digest('hex').slice(0, 10)];
        });
        writeFileSync(new URL(`hors-ligne-${lang}.json`, dir), JSON.stringify({ files, pages: Object.fromEntries(list) }));
      }
    },
  },
};

export default defineConfig({
  site: 'https://wesley-dmg.github.io',
  base: BASE || '/',
  trailingSlash: 'always',
  output: 'static',
  // La coloration intégrée écrit des attributs style=, bloqués par la CSP : blocs de code en CSS seul.
  markdown: { syntaxHighlight: false },
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    // Pages /en/ et /fr/ ; la racine / est une page de redirection écrite à la main
    // (src/pages/index.astro) qui choisit la langue du visiteur.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // Content Security Policy en balise <meta> (GitHub Pages n'envoie pas d'en-têtes HTTP).
  // Astro ajoute lui-même les hashes des scripts et styles qu'il génère (script-src / style-src) ;
  // pas de 'unsafe-inline'. Limites d'une CSP en <meta> : `frame-ancestors`, `report-uri` et `sandbox`
  // sont ignorés par les navigateurs (donc non écrits ici), et la protection contre l'intégration du site
  // dans un cadre (clickjacking) n'est pas possible sur GitHub Pages sans en-tête HTTP.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "font-src 'self'", // polices auto-hébergées (@fontsource), aucun CDN
        `connect-src 'self'${formSources}`,
        `form-action 'self'${formSources}`,
        "base-uri 'self'",
        "object-src 'none'",
        "manifest-src 'self'",
        "worker-src 'self'", // service worker (public/sw.js)
        'upgrade-insecure-requests',
      ],
      // Scripts en ligne écrits à la main dans des pages (hors BaseLayout, qui déclare le sien) :
      // /index.astro (redirection de langue) et /404.astro (anciens liens /wesley-dmg/).
      // À recalculer si leur texte change (voir README, section « Sécurité »).
      scriptDirective: {
        hashes: [
          'sha256-+qOjS62Z5RyyUnj8UKqDBowSi1XVBUw66DwLojxwiJI=', // src/pages/index.astro
          'sha256-mf+mqEpe86rraZNlxHMsIqX0OSaKSxsrorSMiqiAmnc=', // src/pages/404.astro
        ],
      },
    },
  },
  integrations: [
    offlineLists,
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      // La page 404 et la redirection racine (noindex) n'ont pas leur place dans le sitemap.
      // Les articles hors des vagues indexées (src/utils/blog-waves.ts) sont noindex : absents aussi.
      filter: (page) => new URL(page).pathname !== `${BASE}/` && !page.endsWith('/404/') && isIndexablePathname(new URL(page).pathname),
      // Date de dernière mise à jour des articles (frontmatter), rien pour les autres pages.
      serialize: (item) => {
        const lastmod = blogLastmod(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Aucun fichier (police, image) n'est intégré en `data:` dans le CSS : la CSP reste stricte
    // (`font-src 'self'`, `img-src 'self'`) et chaque ressource est une requête vers le site lui-même.
    build: { assetsInlineLimit: 0 },
  },
});
