import type { CollectionEntry } from 'astro:content';
import { entrySlug } from '../../utils/content';
import { strings } from './strings';
import type { Lang } from '../../i18n/utils';

/** URL de la licence des textes (utilisée dans le JSON-LD). */
export const TEXT_LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';

/**
 * Contenu complet du fichier SKILL.md d'un skill : l'en-tête (name, description) attendu par
 * Claude Code, le titre, le corps de l'entrée et la licence. Sert au bouton « copier »
 * et au téléchargement : un seul texte, pas de copie à tenir à jour.
 */
export function skillMarkdown(entry: CollectionEntry<'skills'>, lang: Lang): string {
  const { title, description } = entry.data;
  const body = (entry.body ?? '').trim();
  return [
    '---',
    `name: ${entrySlug(entry.id)}`,
    `description: ${JSON.stringify(description)}`,
    '---',
    '',
    `# ${title}`,
    '',
    body,
    '',
    '---',
    strings[lang].fileLicense,
    '',
  ].join('\n');
}
