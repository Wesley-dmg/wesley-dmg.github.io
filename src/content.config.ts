import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './utils/categories';

// Un contenu existe en anglais et en français : `translationKey` relie les deux versions
// (même clé, langues différentes) pour le hreflang et le sélecteur de langue.
const baseFields = ({ image }: SchemaContext) =>
  z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    language: z.enum(['en', 'fr']),
    translationKey: z.string().min(1),
    image: image().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  });

// Thème (liste fermée, voir src/utils/categories.ts) : filtre du blog, des astuces et des e-books.
const categoryField = z.enum(categories);

// Texte alternatif obligatoire dès qu'il y a une image (SEO et accessibilité).
const requireImageAlt = <T extends z.ZodType<{ image?: unknown; imageAlt?: string }>>(schema: T) =>
  schema.refine((entry) => !entry.image || (entry.imageAlt && entry.imageAlt.length > 0), {
    message: 'imageAlt est obligatoire quand image est renseignée',
    path: ['imageAlt'],
  });

const loader = (name: 'blog' | 'projects' | 'skills' | 'services') =>
  glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${name}` });

const blog = defineCollection({
  loader: loader('blog'),
  schema: (context) => requireImageAlt(baseFields(context).extend({ category: categoryField })),
});

const projects = defineCollection({
  loader: loader('projects'),
  schema: (context) =>
    requireImageAlt(
      baseFields(context).extend({
        status: z.enum(['in-service', 'delivered', 'mvp', 'in-progress', 'in-preparation']),
        pillar: z.enum(['ai', 'automation', 'backend', 'website']),
        stack: z.array(z.string()).default([]),
        // Résultat chiffré : uniquement ce que Wesley a confirmé.
        result: z.string().optional(),
        demoUrl: z.url({ protocol: /^https$/ }).optional(),
        codeUrl: z.url({ protocol: /^https$/ }).optional(),
        /** L'essentiel en trois phrases, affiché en haut de la fiche. Facultatif. */
        summary: z.object({ need: z.string(), solution: z.string(), result: z.string() }).optional(),
        /** Questions fréquentes (réponses factuelles), reprises en JSON-LD FAQPage. Facultatif. */
        faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
        featured: z.boolean().default(false),
      }),
    ),
});

const skills = defineCollection({
  loader: loader('skills'),
  schema: (context) =>
    requireImageAlt(
      baseFields(context).extend({
        category: categoryField,
        // Nature du contenu : astuce (skill, commande, hook) ou e-book.
        kind: z.enum(['skill', 'command', 'hook', 'ebook']).default('skill'),
        license: z.string().optional(),
        // Un fichier de public/ (chemin commençant par un seul /) ou une adresse https.
        downloadUrl: z.string().regex(/^(\/(?!\/)|https:\/\/)/).optional(),
      }),
    ),
});

// Une page de service par entrée (et par langue, même `translationKey`) : contenu structuré en
// listes ; le corps Markdown (sans titres) est l'explication détaillée. Aucun prix, délai ni chiffre.
const services = defineCollection({
  loader: loader('services'),
  schema: (context) =>
    requireImageAlt(
      baseFields(context).extend({
        /** Titre H1, précis et parlant. */
        heading: z.string().min(1),
        /** Réponse courte en tête de page (utile aux moteurs de réponse). */
        lead: z.string().min(1),
        /** Type de service pour le JSON-LD. */
        serviceType: z.string().min(1),
        order: z.number().int(),
        audience: z.array(z.string()).min(1),
        problems: z.array(z.string()).min(1),
        deliverables: z.array(z.string()).min(1),
        steps: z.array(z.object({ title: z.string(), text: z.string() })).min(3),
        stack: z.array(z.string()).default([]),
        /** Ce qui fait varier le prix (aucun montant : les tarifs ne sont pas publiés). */
        priceFactors: z.array(z.string()).default([]),
        /** Questions fréquentes (réponses sans chiffre inventé), reprises en JSON-LD FAQPage. */
        faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
        /** `translationKey` d'articles, de projets et d'autres services à lier. */
        blog: z.array(z.string()).default([]),
        projects: z.array(z.string()).default([]),
        related: z.array(z.string()).default([]),
      }),
    ),
});

export const collections = { blog, projects, skills, services };
