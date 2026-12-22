import { getPublished } from './content';
import { languages, type Lang } from '../i18n/utils';
import { categoryPath, categorySlugs, countByCategory, type Category, type CategorySection } from './categories';

/** Éléments publiés d'une section dans une langue. */
const entriesOf = (section: CategorySection, lang: Lang) => getPublished(section, lang);

/** Catégories qui ont au moins un élément publié dans cette langue : seules elles ont une page. */
export async function populatedCategories(section: CategorySection, lang: Lang): Promise<Category[]> {
  return countByCategory(await entriesOf(section, lang)).map((item) => item.category);
}

/** Pour hreflang et sélecteur de langue : une langue sans élément dans la catégorie n'a pas de page. */
export async function categoryAlternates(section: CategorySection, category: Category): Promise<Partial<Record<Lang, string>>> {
  const alternates: Partial<Record<Lang, string>> = {};
  for (const lang of languages) {
    if ((await populatedCategories(section, lang)).includes(category)) alternates[lang] = categoryPath(section, lang, category);
  }
  return alternates;
}

/** `getStaticPaths` commun aux pages de catégorie : un chemin par catégorie non vide. */
export async function categoryStaticPaths(section: CategorySection, lang: Lang) {
  return (await populatedCategories(section, lang)).map((category) => ({
    params: { category: categorySlugs[category][lang] },
    props: { category },
  }));
}

