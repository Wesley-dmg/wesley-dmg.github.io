// Catégories de contenu (blog, astuces, e-books). Module sans dépendance d'exécution :
// il est aussi lu par `content.config.ts` pour la liste fermée du schéma.
export const categories = [
  'ia-automatisation',
  'python-django',
  'api-backend',
  'web-scraping',
  'creation-de-sites',
  'deploiement-securite',
] as const;

export type Category = (typeof categories)[number];
export type CategorySection = 'blog' | 'skills';
type LangCode = 'en' | 'fr';

/** Segment d'URL de chaque langue : /en/blog/category/<slug>/ et /fr/blog/categorie/<slug>/. */
export const categorySegment: Record<LangCode, string> = { en: 'category', fr: 'categorie' };

/** Fin d'URL par langue (l'anglais a un slug en anglais ; la valeur du schéma reste celle de la liste). */
export const categorySlugs: Record<Category, Record<LangCode, string>> = {
  'ia-automatisation': { en: 'ai-automation', fr: 'ia-automatisation' },
  'python-django': { en: 'python-django', fr: 'python-django' },
  'api-backend': { en: 'api-backend', fr: 'api-backend' },
  'web-scraping': { en: 'web-scraping', fr: 'web-scraping' },
  'creation-de-sites': { en: 'website-creation', fr: 'creation-de-sites' },
  'deploiement-securite': { en: 'deployment-security', fr: 'deploiement-securite' },
};

/** Chemin (sous /{lang}/) de la page d'une catégorie. */
export const categoryPath = (section: CategorySection, lang: LangCode, category: Category): string =>
  `${section}/${categorySegment[lang]}/${categorySlugs[category][lang]}/`;

export const categoryFromSlug = (lang: LangCode, slug: string): Category | undefined =>
  categories.find((category) => categorySlugs[category][lang] === slug);

/** Catégories qui ont au moins un élément, avec leur nombre, dans l'ordre de la liste. */
export function countByCategory(entries: { data: { category: Category } }[]): { category: Category; count: number }[] {
  return categories
    .map((category) => ({ category, count: entries.filter((entry) => entry.data.category === category).length }))
    .filter((item) => item.count > 0);
}
