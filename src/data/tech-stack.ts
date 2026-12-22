// Technologies validées par Jorys le 22/12/2026 (source privée : devfolio/technologies-validees.md).
// Une entrée = un nom propre (non traduit) ; `slug` = logo Simple Icons (src/data/tech-icons.ts), `tag` = pastille
// d'abréviation quand il n'existe pas de logo libre. Ne rien ajouter ici sans l'accord de Wesley.
export interface TechItem {
  name: string;
  slug?: string;
  tag?: string;
}

export interface TechGroup {
  id: string;
  title: { en: string; fr: string };
  items: TechItem[];
}

export const techGroups: TechGroup[] = [
  {
    id: 'languages',
    title: { en: 'Languages', fr: 'Langages' },
    items: [
      { name: 'Python', slug: 'python' },
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'SQL', tag: 'SQL' },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend and APIs (my specialty)', fr: 'Backend et API (ma spécialité)' },
    items: [
      { name: 'Django', slug: 'django' },
      { name: 'Django REST Framework', tag: 'DRF' },
      { name: 'Django Ninja', tag: 'NJ' },
      { name: 'FastAPI', slug: 'fastapi' },
      { name: 'Celery', slug: 'celery' },
      { name: 'Django-Q2', tag: 'Q2' },
      { name: 'Django Channels', tag: 'CH' },
    ],
  },
  {
    id: 'databases',
    title: { en: 'Databases', fr: 'Bases de données' },
    items: [
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'MySQL', slug: 'mysql' },
      { name: 'Redis', slug: 'redis' },
      { name: 'Supabase', slug: 'supabase' },
      { name: 'Neon', slug: 'neon' },
      { name: 'Firebase', slug: 'firebase' },
    ],
  },
  {
    id: 'ai',
    title: { en: 'AI and language models', fr: 'IA et modèles de langage' },
    items: [
      { name: 'Claude', slug: 'claude' },
      { name: 'OpenAI', tag: 'AI' },
      { name: 'Gemini', slug: 'googlegemini' },
      { name: 'Groq', tag: 'GQ' },
      { name: 'Ollama', slug: 'ollama' },
      { name: 'LangChain', slug: 'langchain' },
      { name: 'MCP', slug: 'modelcontextprotocol' },
      { name: 'RAG', tag: 'RAG' },
      { name: 'Embeddings', tag: 'EMB' },
    ],
  },
  {
    id: 'vectors',
    title: { en: 'Vector search', fr: 'Recherche vectorielle' },
    items: [
      { name: 'pgvector', tag: 'PGV' },
      { name: 'Qdrant', slug: 'qdrant' },
      { name: 'Chroma', tag: 'CHR' },
    ],
  },
  {
    id: 'automation',
    title: { en: 'Automation and data collection', fr: 'Automatisation et collecte de données' },
    items: [
      { name: 'n8n', slug: 'n8n' },
      { name: 'Zapier', slug: 'zapier' },
      { name: 'Playwright', tag: 'PW' },
      { name: 'Selenium', slug: 'selenium' },
    ],
  },
  {
    id: 'deployment',
    title: { en: 'Deployment and hosting', fr: 'Déploiement et hébergement' },
    items: [
      { name: 'Docker', slug: 'docker' },
      { name: 'Docker Compose', tag: 'DC' },
      { name: 'GitHub Actions', slug: 'githubactions' },
      { name: 'Linux', slug: 'linux' },
      { name: 'Nginx', slug: 'nginx' },
      { name: 'Gunicorn', slug: 'gunicorn' },
      { name: 'AWS', tag: 'AWS' },
      { name: 'Render', slug: 'render' },
      { name: 'Railway', slug: 'railway' },
      { name: 'Vercel', slug: 'vercel' },
      { name: 'Cloudflare', slug: 'cloudflare' },
      { name: 'GitHub Pages', slug: 'githubpages' },
      { name: 'OVH', slug: 'ovh' },
      { name: 'o2switch', tag: 'O2' },
      { name: 'LWS', tag: 'LWS' },
    ],
  },
  {
    id: 'messaging',
    title: { en: 'Messaging and payments', fr: 'Messagerie et paiement' },
    items: [
      { name: 'WhatsApp Business API', slug: 'whatsapp' },
      { name: 'Telegram', slug: 'telegram' },
      { name: 'Meta API', slug: 'meta' },
      { name: 'Twilio', tag: 'TW' },
      { name: 'Brevo', slug: 'brevo' },
      { name: 'FedaPay', tag: 'FP' },
      { name: 'KKiaPay', tag: 'KK' },
      { name: 'Mobile Money', tag: 'MM' },
    ],
  },
  {
    id: 'business',
    title: { en: 'E-commerce, management and maps', fr: 'E-commerce, gestion et cartes' },
    items: [
      { name: 'Shopify', slug: 'shopify' },
      { name: 'Odoo', slug: 'odoo' },
      { name: 'Leaflet', slug: 'leaflet' },
      { name: 'OpenStreetMap', slug: 'openstreetmap' },
      { name: 'Sentry', slug: 'sentry' },
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Front-end (a complement, not my specialty)', fr: 'Front-end (un complément, pas ma spécialité)' },
    items: [
      { name: 'HTML and CSS', tag: 'H/C' },
      { name: 'Tailwind CSS', slug: 'tailwindcss' },
      { name: 'React', slug: 'react' },
      { name: 'Next.js', slug: 'nextdotjs' },
      { name: 'Astro', slug: 'astro' },
    ],
  },
];
