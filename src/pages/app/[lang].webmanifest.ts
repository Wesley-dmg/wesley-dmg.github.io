// Manifeste de l'application installable, un par langue : /app/fr.webmanifest et /app/en.webmanifest.
import type { APIRoute } from 'astro';
import { languages, localizedPath, useTranslations, type Lang } from '../../i18n/utils';
import { SITE_NAME } from '../../utils/site';

export const getStaticPaths = () => languages.map((lang) => ({ params: { lang } }));

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const t = useTranslations(lang);
  const base = import.meta.env.BASE_URL;
  const icon = (file: string, sizes: string, purpose: string) => ({ src: `${base}icons/${file}`, sizes, type: 'image/png', purpose });
  return new Response(
    JSON.stringify({
      id: localizedPath(lang),
      name: SITE_NAME,
      short_name: 'Wesley',
      description: t('home.hero.subtitle'),
      lang,
      start_url: localizedPath(lang),
      scope: base,
      display: 'standalone',
      background_color: '#0c0c0c',
      theme_color: '#0c0c0c',
      icons: [icon('icon-192.png', '192x192', 'any'), icon('icon-512.png', '512x512', 'any'), icon('maskable-512.png', '512x512', 'maskable')],
      shortcuts: [
        { name: t('nav.contact'), url: localizedPath(lang, 'contact/') },
        { name: t('nav.projects'), url: localizedPath(lang, 'projects/') },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
};
