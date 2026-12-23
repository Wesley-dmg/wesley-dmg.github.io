// llms.txt (llmstxt.org) généré au build : uniquement les pages prêtes et les contenus publiés.
// Les textes viennent du dictionnaire i18n et du contenu de Wesley ; rien n'est écrit ici à la main.
import type { APIRoute } from 'astro';
import { languages, localizedUrl, useTranslations, type Lang, type TranslationKey } from '../i18n/utils';
import { pageLinks } from '../i18n/nav';
import { getPublished, entrySlug, type CollectionName } from '../utils/content';
import { categoryPath, countByCategory, type Category } from '../utils/categories';
import { isBlogIndexable } from '../utils/blog-waves';
import { SITE_NAME, profiles } from '../utils/site';
import { homeFaq } from '../utils/home-faq';

export const prerender = true;

const sectionNames: Record<Lang, Record<'pages' | CollectionName, string>> = {
  en: { pages: 'Pages', services: 'Services', projects: 'Projects', blog: 'Blog', skills: 'Training and tips' },
  fr: { pages: 'Pages', services: 'Services', projects: 'Projets', blog: 'Blog', skills: 'Formation et astuces' },
};
const categoryHeading: Record<Lang, string> = { en: 'categories', fr: 'catégories' };
const languageNames: Record<Lang, string> = { en: 'English', fr: 'Français' };
const collections: CollectionName[] = ['services', 'projects', 'blog', 'skills'];

// Une ligne par lien : espaces normalisés, crochets du titre neutralisés (le Markdown ne casse pas).
const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim();
const link = (title: string, url: string, description?: string) =>
  `- [${oneLine(title).replace(/[[\]]/g, '')}](${url})${description ? `: ${oneLine(description)}` : ''}`;

async function sectionsFor(lang: Lang): Promise<string[]> {
  const t = useTranslations(lang);
  const names = sectionNames[lang];
  const pages = pageLinks
    .filter((page) => page.ready)
    .map((page) => {
      const key = page.path === '' ? 'home' : page.path.replace('/', '');
      const description = ['legal', 'privacy'].includes(key) ? undefined : t(`${key}.description` as TranslationKey);
      return link(t(page.label), localizedUrl(lang, page.path), description);
    });

  const blocks = [`## ${languageNames[lang]} — ${names.pages}\n\n${pages.join('\n')}`];
  for (const name of collections) {
    // `!draft` explicite : en dev, les brouillons ne doivent pas entrer dans le fichier.
    const published = (await getPublished(name, lang)).filter((entry) => !entry.data.draft);
    const entries = published.filter((entry) => name !== 'blog' || isBlogIndexable(lang, entrySlug(entry.id)));
    if (entries.length === 0) continue;
    const lines = entries.map((entry) =>
      link(entry.data.title, localizedUrl(lang, `${name}/${entrySlug(entry.id)}/`), entry.data.description),
    );
    blocks.push(`## ${languageNames[lang]} — ${names[name]}\n\n${lines.join('\n')}`);
    if (name === 'blog' || name === 'skills') {
      const cats = countByCategory(published as { data: { category: Category } }[]).map(({ category }) =>
        link(
          t(`category.${category}.label` as TranslationKey),
          localizedUrl(lang, categoryPath(name, lang, category)),
          t(`category.${category}.description` as TranslationKey),
        ),
      );
      blocks.push(`## ${languageNames[lang]} — ${names[name]} (${categoryHeading[lang]})\n\n${cats.join('\n')}`);
    }
  }
  const faq = homeFaq(lang).map(({ question, answer }) => `### ${oneLine(question)}\n\n${oneLine(answer)}`);
  blocks.push(`## ${languageNames[lang]} — FAQ\n\n${faq.join('\n\n')}`);
  return blocks;
}

export const GET: APIRoute = async () => {
  const summary = languages.map((lang) => {
    const t = useTranslations(lang);
    return `> ${t('home.description')} ${t('services.description')}`;
  });
  const blocks = (await Promise.all(languages.map(sectionsFor))).flat();
  const profileNames: Record<keyof typeof profiles, string> = { github: 'GitHub', linkedin: 'LinkedIn', upwork: 'Upwork', codeur: 'Codeur', codeurSecond: 'Codeur (2)' };
  const optional = (Object.keys(profiles) as (keyof typeof profiles)[]).map((key) => link(profileNames[key], profiles[key]));

  const body = [`# ${SITE_NAME}`, summary.join('\n>\n'), ...blocks, `## Optional\n\n${optional.join('\n')}`].join('\n\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
