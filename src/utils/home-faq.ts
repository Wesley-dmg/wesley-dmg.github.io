// Questions fréquentes de l'accueil : une seule source pour le texte affiché et pour le JSON-LD FAQPage.
import { useTranslations, type Lang, type TranslationKey } from '../i18n/utils';

export function homeFaq(lang: Lang): { question: string; answer: string }[] {
  const t = useTranslations(lang);
  return [1, 2, 3, 4, 5, 6].map((n) => ({
    question: t(`home.faq.q${n}` as TranslationKey),
    answer: t(`home.faq.a${n}` as TranslationKey),
  }));
}
