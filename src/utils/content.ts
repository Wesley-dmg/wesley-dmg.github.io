import { getCollection, type CollectionEntry } from 'astro:content';
import { languages, type Lang } from '../i18n/utils';
import { blogWaves } from './blog-waves';

export type CollectionName = 'blog' | 'projects' | 'skills' | 'services';

/** `en/mon-article` -> `mon-article` : le dossier de langue ne fait pas partie de l'URL. */
export const entrySlug = (id: string): string => id.replace(/^(en|fr)\//, '');

/** Faute de frappe dans blog-waves.ts : un slug listé qui n'existe pas désindexerait l'article en silence. */
let wavesChecked = false;
async function checkBlogWaves(): Promise<void> {
  if (wavesChecked) return;
  wavesChecked = true;
  const all = await getCollection('blog');
  for (const wave of blogWaves) {
    for (const lang of languages) {
      const entry = all.find((e) => e.data.language === lang && entrySlug(e.id) === wave[lang]);
      if (!entry) throw new Error(`blog-waves.ts : l'article ${lang}/${wave[lang]} n'existe pas.`);
      if (entry.data.translationKey !== wave.translationKey) throw new Error(`blog-waves.ts : ${lang}/${wave[lang]} n'a pas la translationKey ${wave.translationKey}.`);
    }
  }
  const listed = new Set(blogWaves.flatMap((w) => languages.map((l) => `${l}/${w[l]}`)));
  for (const e of all) if (!listed.has(`${e.data.language}/${entrySlug(e.id)}`)) console.warn(`[blog-waves] ${e.id} n'est dans aucune vague : noindex.`);
}

const isVisible = (draft: boolean): boolean => import.meta.env.DEV || !draft;

/** Entrées publiées d'une langue, la plus récente d'abord. Les brouillons ne sont visibles qu'en dev. */
export async function getPublished<N extends CollectionName>(
  name: N,
  lang: Lang,
): Promise<CollectionEntry<N>[]> {
  if (name === 'blog') await checkBlogWaves();
  const entries = await getCollection(name, ({ data }) => data.language === lang && isVisible(data.draft));
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Services publiés d'une langue, dans l'ordre voulu (`order`). */
export async function getServices(lang: Lang): Promise<CollectionEntry<'services'>[]> {
  const entries = await getPublished('services', lang);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Entrées publiées d'une langue dont la `translationKey` est dans la liste (ordre de la liste). */
export async function getByKeys<N extends CollectionName>(name: N, lang: Lang, keys: string[]): Promise<CollectionEntry<N>[]> {
  const entries = await getPublished(name, lang);
  return keys.flatMap((key) => entries.filter((entry) => entry.data.translationKey === key));
}

/**
 * Pour chaque langue, le chemin (sous /{lang}/) de la version qui porte la même
 * `translationKey` et qui est visible. Une langue absente n'a pas de hreflang.
 */
export async function getAlternates(
  name: CollectionName,
  entry: CollectionEntry<CollectionName>,
): Promise<Partial<Record<Lang, string>>> {
  const siblings = await getCollection(name, ({ data }) => data.translationKey === entry.data.translationKey && isVisible(data.draft));
  const alternates: Partial<Record<Lang, string>> = {};
  for (const lang of languages) {
    const match = siblings.find((sibling) => sibling.data.language === lang);
    if (match) alternates[lang] = `${name}/${entrySlug(match.id)}/`;
  }
  return alternates;
}
