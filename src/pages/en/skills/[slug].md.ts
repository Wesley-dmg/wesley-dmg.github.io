import type { APIRoute, GetStaticPaths } from 'astro';
import { getPublished, entrySlug } from '../../../utils/content';
import { skillMarkdown } from '../../../components/skills/skillFile';

// SKILL.md téléchargeable de chaque skill publié, généré depuis le même texte que la page.
export const getStaticPaths = (async () => {
  const entries = (await getPublished('skills', 'en')).filter((entry) => entry.data.category === 'skill');
  return entries.map((entry) => ({ params: { slug: entrySlug(entry.id) }, props: { entry } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(skillMarkdown(props.entry, 'en'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
