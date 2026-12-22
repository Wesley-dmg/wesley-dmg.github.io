<!-- README rédigé à partir des textes de Wesley (bios, profil). Brouillon à valider par lui avant publication. -->

<div align="center">

# Wesley Domingo

**Python and Django backend developer · AI integrations · Automation · REST APIs**

Cotonou, Benin · working remotely · 🇬🇧 English · 🇫🇷 Français

[Portfolio](https://wesley-dmg.github.io/) · [LinkedIn](https://www.linkedin.com/in/wesleydomingo01/) · [Upwork](https://www.upwork.com/freelancers/~01fb66d226353e2577) · [GitHub](https://github.com/Wesley-dmg)

</div>

---

🇬🇧 [English](#-english) · 🇫🇷 [Français](#-français)

---

## 🇬🇧 English

### Hi, I'm Wesley

I'm a Python and Django backend developer based in Cotonou, Benin, freelancing since 2023.
I add AI to software that already exists: chatbots and assistants that answer from a company's own data,
AI features inside Django apps, and automations that remove repetitive work. Underneath, I build the
REST APIs and back ends they rely on.

I also teach Python and Django, and I hold Claude Academy certificates.

### What I do

| | |
|---|---|
| **AI integration** | Plugging AI into products, activities and processes |
| **Automation and web scraping** | Data collection, scheduled tasks, chatbots |
| **Backend and REST APIs** | The solid technical base: Python and Django |

### About this repository

This is the source of my portfolio, a bilingual (English and French) static site. The real proof
(projects, articles, skills) is the star; the design only serves it.

- **Astro 7**: static pages generated in pure HTML, so every important text is readable without JavaScript
- **Tailwind CSS 4**: configured in CSS, with a dark "frosted glass" design system and no electric blue
- **Self-hosted fonts**: Space Grotesk (headings), Inter (text), JetBrains Mono (code)
- **Bilingual by design**: `/en/` and `/fr/`, one dictionary per language, `hreflang` links between versions
- **Accessible**: skip link, keyboard navigation, visible focus ring, semantic landmarks, and a button to reduce motion (the system preference is respected too)
- **Deployed automatically** to GitHub Pages by GitHub Actions on every push to `main`

> Project status: **session 1 (foundations)** is done. Content pages (projects, blog, skills, contact),
> full SEO and the scroll animation come in the next sessions. Text marked **[EXAMPLE]** is a placeholder.

### Run it locally

You need Node.js 22.23.4 or newer.

```bash
npm install        # install dependencies
npm run dev        # dev server on http://localhost:4321
npm run build      # production build in dist/
npm run preview    # serve the production build
npm run check      # type and template checks
```

### Contact form and security

- **Contact form**: it reads `PUBLIC_FORM_ENDPOINT` (the public URL of a Formspree or Web3Forms form, not a secret) at build time. Empty or absent: the form stays hidden and the site shows my other contact options. Locally, copy `.env.example` to `.env` and fill it in (`.env` is never committed). On GitHub: Settings > Secrets and variables > Actions > **Variables** > New repository variable `PUBLIC_FORM_ENDPOINT` (a variable, not a secret), then re-run the *Deploy to GitHub Pages* workflow. With Web3Forms, setting the public variable `PUBLIC_WEB3FORMS_KEY` is enough: the endpoint is then inferred.
- **Content Security Policy**: set in `astro.config.mjs` (`security.csp`) and written by Astro as a `<meta>` tag, because GitHub Pages sends no custom HTTP headers. Scripts and styles are allowed by hash (no `unsafe-inline`); fonts, images and scripts come from the site itself; the form endpoint is the only external origin, allowed in `form-action` and `connect-src` only. Limit of a `<meta>` CSP: `frame-ancestors` is ignored, so clickjacking protection is not possible on GitHub Pages.
- **Inline scripts**: `BaseLayout` computes the hash of its own script. The redirect scripts of `src/pages/index.astro` and `src/pages/404.astro` have their hash written in `astro.config.mjs`; if you edit one of them, build, then recompute its hash (`sha256` in base64 of the script text found in `dist/`) and replace it.
- **Dependencies**: Dependabot is active. The TypeScript 7 major update is ignored until `@astrojs/check` accepts it. Never run `npm audit fix --force`.

### Project structure

```text
.github/workflows/   build and deploy to GitHub Pages
public/              favicon, robots.txt, llms.txt, social previews, e-books, frames
src/
  components/        layout (header, footer, language switcher, motion toggle), ui, seo, ...
  content/           Markdown collections: blog, projects, skills (each with en/ and fr/)
  i18n/              en.json, fr.json, translation helpers
  layouts/           BaseLayout, ArticleLayout
  pages/             / (language redirect), en/, fr/, 404
  styles/            global.css (design tokens) and glass.css (frosted glass)
```

### Rules I follow on this project

- No invented content: every text, figure and claim about me comes from me
- No secret in the code: no `.env` committed, only a `.env.example` without values
- Dark theme only, glass material; amber used once per screen at most
- Every page exists in both languages, with its own title and description

### License

Not chosen yet. Until a license is added, all rights are reserved.

---

## 🇫🇷 Français

### Bonjour, je suis Wesley

Je suis développeur backend Python et Django, basé à Cotonou, au Bénin, freelance depuis 2023.
J'ajoute l'IA aux logiciels qui existent déjà : chatbots et assistants qui répondent à partir des
données de l'entreprise, fonctions d'IA dans des applications Django, automatisations qui suppriment
les tâches répétitives. En dessous, je construis les API REST et les back ends sur lesquels tout cela repose.

Je donne aussi des formations Python et Django, et je suis certifié par la Claude Academy.

### Ce que je fais

| | |
|---|---|
| **Intégration d'IA** | Brancher l'IA sur les produits, les activités et les processus |
| **Automatisation et web scraping** | Collecte de données, tâches automatiques, chatbots |
| **Backend et API REST** | La base technique solide : Python et Django |

### À propos de ce dépôt

Voici le code source de mon portfolio, un site statique bilingue (anglais et français). La preuve
technique (projets, articles, skills) reste la star ; le design est là pour la servir.

- **Astro 7** : pages statiques générées en HTML pur, donc tout texte important se lit sans JavaScript
- **Tailwind CSS 4** : configuré dans le CSS, avec un design « verre dépoli » sombre, sans bleu électrique
- **Polices auto-hébergées** : Space Grotesk (titres), Inter (texte), JetBrains Mono (code)
- **Bilingue dès la conception** : `/en/` et `/fr/`, un dictionnaire par langue, liens `hreflang` entre les versions
- **Accessible** : lien d'évitement, navigation au clavier, focus visible, repères sémantiques, bouton pour réduire les animations (la préférence du système est aussi respectée)
- **Déployé automatiquement** sur GitHub Pages par GitHub Actions à chaque push sur `main`

> État du projet : la **session 1 (fondations)** est terminée. Les pages de contenu (projets, blog,
> skills, contact), le SEO complet et l'animation au scroll arrivent dans les sessions suivantes.
> Un texte marqué **[EXEMPLE]** est provisoire.

### Lancer le site en local

Il faut Node.js 22.23.4 ou plus récent.

```bash
npm install        # installer les dépendances
npm run dev        # serveur de développement sur http://localhost:4321
npm run build      # build de production dans dist/
npm run preview    # servir le build de production
npm run check      # vérification des types et des gabarits
```

### Formulaire de contact et sécurité

- **Formulaire de contact** : il lit `PUBLIC_FORM_ENDPOINT` (l'URL publique d'un formulaire Formspree ou Web3Forms, pas un secret) au moment du build. Vide ou absente : le formulaire reste masqué et le site montre mes autres moyens de contact. En local, copier `.env.example` en `.env` et le remplir (`.env` n'est jamais commité). Sur GitHub : Settings > Secrets and variables > Actions > **Variables** > New repository variable `PUBLIC_FORM_ENDPOINT` (une variable, pas un secret), puis relancer le workflow *Deploy to GitHub Pages*.
- **Content Security Policy** : définie dans `astro.config.mjs` (`security.csp`) et écrite par Astro dans une balise `<meta>`, car GitHub Pages n'envoie pas d'en-têtes HTTP personnalisés. Scripts et styles sont autorisés par hash (pas de `unsafe-inline`) ; polices, images et scripts viennent du site lui-même ; le point d'envoi du formulaire est la seule origine externe, autorisée dans `form-action` et `connect-src` seulement. Limite d'une CSP en `<meta>` : `frame-ancestors` est ignoré, donc la protection contre le clickjacking n'est pas possible sur GitHub Pages.
- **Scripts en ligne** : `BaseLayout` calcule le hash de son propre script. Les scripts de redirection de `src/pages/index.astro` et `src/pages/404.astro` ont leur hash écrit dans `astro.config.mjs` ; si l'un d'eux est modifié, construire le site puis recalculer son hash (`sha256` en base64 du texte du script dans `dist/`) et le remplacer.
- **Dépendances** : Dependabot est actif. La montée majeure de TypeScript 7 est ignorée tant que `@astrojs/check` ne l'accepte pas. Ne jamais lancer `npm audit fix --force`.

### Règles suivies sur ce projet

- Aucun contenu inventé : chaque texte, chiffre et affirmation me concernant vient de moi
- Aucun secret dans le code : pas de `.env` commité, seulement un `.env.example` sans valeur
- Thème sombre unique, matière verre ; l'ambre une seule fois par écran au maximum
- Chaque page existe dans les deux langues, avec son propre titre et sa propre description

### Licence

Pas encore choisie. Tant qu'aucune licence n'est ajoutée, tous droits réservés.

---

<div align="center">

**Wesley Domingo** · [LinkedIn](https://www.linkedin.com/in/wesleydomingo01/) · [Upwork](https://www.upwork.com/freelancers/~01fb66d226353e2577) · [GitHub](https://github.com/Wesley-dmg)

</div>
