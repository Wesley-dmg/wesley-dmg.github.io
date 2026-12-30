// Données structurées (JSON-LD) : fonctions pures, aucune donnée inventée.
// Tout vient de `site.ts`, du dictionnaire i18n ou du contenu publié de la page.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { defaultLang, languages, localizedUrl, useTranslations, type Lang } from '../i18n/utils';
import { SITE_NAME, profiles } from './site';

export interface Crumb {
  name: string;
  /** Chemin sous /{lang}/ ('' = accueil). */
  path: string;
}

type JsonLdNode = Record<string, unknown>;

/** Racine du site avec la base (https://…/wesley-dmg/), slash final compris. */
const siteRoot = (): string => new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href;

export const PERSON_ID = `${siteRoot()}#person`;
export const websiteId = (lang: Lang): string => `${siteRoot()}#website-${lang}`;

/** URL absolue d'un fichier du site (image, etc.) à partir d'un chemin qui inclut déjà la base. */
export const absoluteUrl = (src: string): string => new URL(src, import.meta.env.SITE).href;

/** Sérialisation sûre dans une balise <script> : `<` devient < (évite la fermeture de la balise). */
export const toJsonLd = (data: unknown): string => JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

/** Wesley : nom, métier (texte du site) et profils publics. Ni téléphone, ni e-mail, ni adresse. */
export function personNode(): JsonLdNode {
  // Même nœud sur toutes les pages : aucune valeur ne dépend de la langue de la page.
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_NAME,
    url: localizedUrl(defaultLang),
    jobTitle: languages.map((code) => useTranslations(code)('site.role')),
    image: `${siteRoot()}wesley-domingo.jpg`,
    sameAs: Object.values(profiles),
  };
}

/** Page « À propos » : ProfilePage + compléments du nœud Person (même @id, fusionnés dans le @graph). */
export function profilePageNodes(
  lang: Lang,
  details: { knowsAbout: string[]; alumniOf: string[]; languages: string[] },
): JsonLdNode[] {
  return [
    {
      '@type': 'ProfilePage',
      '@id': `${localizedUrl(lang, 'about/')}#profile`,
      url: localizedUrl(lang, 'about/'),
      inLanguage: lang,
      mainEntity: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      knowsAbout: details.knowsAbout,
      alumniOf: details.alumniOf.map((name) => ({ '@type': 'EducationalOrganization', name })),
      knowsLanguage: details.languages,
    },
  ];
}

export function websiteNode(lang: Lang): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': websiteId(lang),
    name: SITE_NAME,
    url: localizedUrl(lang),
    inLanguage: lang,
    publisher: { '@id': PERSON_ID },
  };
}

/** Page d'entrée (racine du domaine) : nom du site pour les moteurs, rattaché à la personne. */
export function rootSiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': `${siteRoot()}#website`,
    name: SITE_NAME,
    url: siteRoot(),
    inLanguage: [...languages],
    publisher: { '@id': PERSON_ID },
  };
}

/** FAQPage : questions et réponses visibles sur la page, reprises à l'identique (texte brut). */
export function faqNode(items: { question: string; answer: string }[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbNode(lang: Lang, crumbs: Crumb[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: localizedUrl(lang, crumb.path),
    })),
  };
}

interface PageFields {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  tags: string[];
  imageUrl?: string;
}

export function blogPostingNode(page: PageFields): JsonLdNode {
  const url = localizedUrl(page.lang, page.path);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: page.title,
    description: page.description,
    datePublished: isoDate(page.date),
    dateModified: isoDate(page.updated ?? page.date),
    inLanguage: page.lang,
    ...(page.tags.length > 0 && { keywords: page.tags.join(', ') }),
    ...(page.imageUrl && { image: page.imageUrl }),
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  };
}

interface ProjectFields extends PageFields {
  /** Site en ligne du projet. */
  demoUrl?: string;
  stack: string[];
  codeUrl?: string;
}

/** Fiche projet : œuvre créée par Wesley (dépôt de code si Wesley en a donné un). */
export function projectNode(page: ProjectFields): JsonLdNode {
  const url = localizedUrl(page.lang, page.path);
  return {
    '@type': page.codeUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${url}#project`,
    mainEntityOfPage: url,
    url,
    name: page.title,
    description: page.description,
    dateCreated: isoDate(page.date),
    inLanguage: page.lang,
    ...(page.stack.length > 0 && { keywords: page.stack.join(', ') }),
    ...(page.codeUrl && { codeRepository: page.codeUrl }),
    ...(page.demoUrl && { sameAs: page.demoUrl }),
    ...(page.imageUrl && { image: page.imageUrl }),
    author: { '@id': PERSON_ID },
  };
}

interface ServiceFields extends PageFields {
  serviceType: string;
}

/** Page de service : prestation proposée par Wesley (aucun prix, aucune zone, aucun avis). */
export function serviceNode(page: ServiceFields): JsonLdNode {
  const url = localizedUrl(page.lang, page.path);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    mainEntityOfPage: url,
    url,
    name: page.title,
    description: page.description,
    serviceType: page.serviceType,
    inLanguage: page.lang,
    ...(page.tags.length > 0 && { keywords: page.tags.join(', ') }),
    provider: { '@id': PERSON_ID },
  };
}

/** Skill ou ressource téléchargeable : œuvre créée par Wesley (licence si indiquée). */
export function skillNode(page: PageFields & { license?: string }): JsonLdNode {
  const url = localizedUrl(page.lang, page.path);
  return {
    '@type': 'CreativeWork',
    '@id': `${url}#skill`,
    mainEntityOfPage: url,
    url,
    name: page.title,
    description: page.description,
    dateCreated: isoDate(page.date),
    inLanguage: page.lang,
    ...(page.license && { license: page.license }),
    author: { '@id': PERSON_ID },
  };
}

/** Image d'aperçu (JPG 1200x630) d'une entrée de contenu ; absente tant que le contenu n'a pas d'image avec texte alternatif. */
export async function ogImageFor(image: ImageMetadata | undefined, alt: string | undefined): Promise<{ url: string; alt: string } | undefined> {
  // Les réseaux sociaux n'affichent pas les SVG : ces illustrations gardent l'aperçu par défaut.
  if (!image || !alt || image.format === 'svg') return undefined;
  const photo = await getImage({ src: image, width: 1200, height: 630, fit: 'cover', format: 'jpg' });
  return { url: absoluteUrl(photo.src), alt };
}

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/** Retire le nom du site d'un titre quand il le ferait couper dans les résultats. */
export function fitTitle(title: string): string {
  const suffix = ` | ${SITE_NAME}`;
  return title.length > TITLE_MAX && title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
}

/** Description courte : retire la consigne « Use when… » des skills, puis coupe à un mot entier. */
export function fitDescription(description: string): string {
  if (description.length <= DESCRIPTION_MAX) return description;
  const main = description.split(/ (?=Use when|À utiliser)/)[0];
  if (main.length <= DESCRIPTION_MAX) return main;
  const cut = main.slice(0, DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[ ,;:]+$/, '')}…`;
}
