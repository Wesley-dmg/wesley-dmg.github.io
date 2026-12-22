// Vagues de publication du blog : seuls les articles des vagues listées dans INDEXED_WAVES sont
// proposés aux moteurs. Les autres restent en ligne et lisibles, mais :
//   - `<meta name="robots" content="noindex, follow">`, sans canonical, sans hreflang, sans JSON-LD ;
//   - absents de `sitemap-index.xml` (filtre dans `astro.config.mjs`) et de `llms.txt`.
// Pour indexer un article : le déplacer dans une vague de INDEXED_WAVES, ou ajouter sa vague à
// INDEXED_WAVES. Rien d'autre à toucher (ni frontmatter, ni `content.config.ts`).
// Un article absent de cette liste est traité comme non indexable (sûr par défaut).
// Fichier sans import d'Astro : `astro.config.mjs` le lit aussi.

/** Vagues ouvertes aux moteurs. Vague 1 d'abord ; ajouter 2 puis 3 au fil des publications. */
export const INDEXED_WAVES: readonly number[] = [1];

export interface BlogWaveEntry {
  /** 1 = soumise à Google en premier ; 2 et 3 = suivantes (voir le rapport blog-vagues). */
  wave: number;
  /** Même `translationKey` dans les deux langues. */
  translationKey: string;
  /** Slug de la version anglaise (nom du fichier sans `.md`). */
  en: string;
  /** Slug de la version française. */
  fr: string;
}

// Ordre = ordre de publication conseillé à l'intérieur d'une vague.
export const blogWaves: readonly BlogWaveEntry[] = [
  { wave: 1, translationKey: 'prix-site-web-benin', en: 'website-cost-benin', fr: 'prix-site-web-benin' },
  // Le numéro `wave` de chaque ligne fait foi. Vague 1 : articles destinés aux clients (prix, caisse, école, assistant).
  { wave: 2, translationKey: 'add-ai-to-existing-django-app', en: 'add-ai-to-existing-django-app', fr: 'add-ai-to-existing-django-app' },
  { wave: 2, translationKey: 'claude-api-python', en: 'claude-api-python', fr: 'claude-api-python' },
  { wave: 2, translationKey: 'creer-agent-ia-claude-python', en: 'creer-agent-ia-claude-python', fr: 'creer-agent-ia-claude-python' },
  { wave: 1, translationKey: 'assistant-ia-whatsapp-pme', en: 'assistant-ia-whatsapp-pme', fr: 'assistant-ia-whatsapp-pme' },
  { wave: 1, translationKey: 'ai-agent-vs-chatbot-vs-automation', en: 'ai-agent-vs-chatbot-vs-automation', fr: 'agent-ia-chatbot-automatisation' },
  { wave: 1, translationKey: 'prix-assistant-ia-logiciel-sur-mesure', en: 'prix-assistant-ia-logiciel-sur-mesure', fr: 'prix-assistant-ia-logiciel-sur-mesure' },

  // Vague 2 : Python/Django et IA, approfondissement.
  { wave: 2, translationKey: 'django-celery-ai-background-jobs', en: 'django-celery-ai-background-jobs', fr: 'django-celery-ai-background-jobs' },
  { wave: 2, translationKey: 'rag-donnees-entreprise', en: 'rag-donnees-entreprise', fr: 'rag-donnees-entreprise' },
  { wave: 2, translationKey: 'claude-vs-openai-api', en: 'claude-vs-openai-api', fr: 'claude-ou-openai-api' },
  { wave: 2, translationKey: 'office-tasks-python-llm', en: 'automate-office-tasks-python-llm', fr: 'automatiser-taches-bureau-python-llm' },
  { wave: 2, translationKey: 'mcp-server-python', en: 'build-mcp-server-python', fr: 'creer-serveur-mcp-python' },
  { wave: 2, translationKey: 'learn-python-django-benin', en: 'learn-python-django-benin', fr: 'apprendre-python-django-cotonou' },

  // Vague 3 : scraping, logiciels sur mesure et études de cas.
  { wave: 3, translationKey: 'web-scraping-python-exemple', en: 'web-scraping-python-exemple', fr: 'web-scraping-python-exemple' },
  { wave: 3, translationKey: 'web-scraping-legal', en: 'web-scraping-legal', fr: 'web-scraping-legal' },
  { wave: 3, translationKey: 'google-maps-prospecting', en: 'scrape-google-maps-for-leads', fr: 'scraper-google-maps-prospection' },
  { wave: 3, translationKey: 'price-monitoring-python', en: 'competitor-price-monitoring-python', fr: 'veille-prix-concurrents-python' },
  { wave: 3, translationKey: 'website-data-to-excel', en: 'website-data-to-excel', fr: 'donnees-site-web-vers-excel' },
  { wave: 1, translationKey: 'logiciel-caisse-hors-ligne', en: 'logiciel-caisse-hors-ligne', fr: 'logiciel-caisse-hors-ligne' },
  { wave: 1, translationKey: 'logiciel-gestion-scolaire', en: 'logiciel-gestion-scolaire', fr: 'logiciel-gestion-scolaire' },
  { wave: 3, translationKey: 'etude-de-cas-cartographie-sites-telecoms', en: 'etude-de-cas-cartographie-sites-telecoms', fr: 'etude-de-cas-cartographie-sites-telecoms' },
];

type BlogLang = 'en' | 'fr';

/** Vague d'un article (par langue et slug), ou `undefined` s'il n'est pas classé. */
export function blogWaveOf(lang: BlogLang, slug: string): number | undefined {
  return blogWaves.find((entry) => entry[lang] === slug)?.wave;
}

/** L'article doit-il être proposé aux moteurs ? Non classé = non. */
export function isBlogIndexable(lang: BlogLang, slug: string): boolean {
  const wave = blogWaveOf(lang, slug);
  return wave !== undefined && INDEXED_WAVES.includes(wave);
}

/** Pour le sitemap : `/en/blog/mon-article/` -> faux si c'est un article hors vagues indexées. Les autres chemins : vrai. */
export function isIndexablePathname(pathname: string): boolean {
  const match = /^\/(en|fr)\/blog\/([^/]+)\/$/.exec(pathname);
  return match ? isBlogIndexable(match[1] as BlogLang, match[2]) : true;
}
