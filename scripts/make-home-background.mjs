// Fabrique les fonds provisoires des pages : src/assets/backgrounds/home/hero.webp et .../blog/hero.webp
// Accueil : un écran de développeur back-end (code Python/Django), flou, clair et coloré (bleu, cyan, violet).
// Blog : un éditeur de notes (texte Markdown), flou, teintes violet et ambre doux.
// Code et texte courts, neutres, sans secret. Aucune personne.
// Usage : node scripts/make-home-background.mjs
// Pour changer un fond, remplacer simplement le fichier hero.webp (voir CLAUDE.md) : ce script n'est plus nécessaire.
// Le script affiche le contraste du texte (muted et ink) sur la zone la plus claire, avec le voile du site (VEIL).
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const W = 2400;
const H = 1500;
const VEIL = 0.4; // doit rester égal au voile de .page-backdrop::after dans hud.css
const BG = [5, 7, 13];

const HOME_FILES = [
  ['views.py', [
    'from django.http import JsonResponse',
    'from django.views.decorators.http import require_POST',
    'from .models import Order',
    'from .tasks import summarize_order',
    '',
    '@require_POST',
    'def create_order(request):',
    '    data = json.loads(request.body)',
    '    order = Order.objects.create(',
    '        customer=data["customer"],',
    '        total=data["total"],',
    '    )',
    '    summarize_order.delay(order.pk)',
    '    return JsonResponse({"id": order.pk}, status=201)',
    '',
    'def order_list(request):',
    '    qs = Order.objects.filter(status="open")',
    '    items = [o.as_dict() for o in qs[:50]]',
    '    return JsonResponse({"items": items})',
    '',
    'class Order(models.Model):',
    '    customer = models.CharField(max_length=120)',
    '    total = models.DecimalField(max_digits=10, decimal_places=2)',
    '    status = models.CharField(max_length=20, default="open")',
    '    created = models.DateTimeField(auto_now_add=True)',
  ]],
  ['tasks.py', [
    'import logging',
    'from celery import shared_task',
    'from .models import Order',
    '',
    'log = logging.getLogger(__name__)',
    '',
    '@shared_task(bind=True, max_retries=3)',
    'def summarize_order(self, order_id):',
    '    try:',
    '        order = Order.objects.get(pk=order_id)',
    '        order.note = build_summary(order)',
    '        order.save(update_fields=["note"])',
    '    except Exception as exc:',
    '        log.warning("retry %s", order_id)',
    '        raise self.retry(exc=exc, countdown=30)',
    '',
    'def build_summary(order):',
    '    return f"{order.customer}: {order.total}"',
    '',
    'urlpatterns = [',
    '    path("orders/", views.order_list),',
    '    path("orders/new/", views.create_order),',
    ']',
  ]],
];

const BLOG_FILES = [
  ['notes.md', [
    '# Notes de lecture',
    '',
    '## Ajouter une fonction à une application existante',
    '- partir d\'un besoin précis, pas d\'une technologie',
    '- écrire un premier test simple',
    '- brancher la tâche en arrière-plan',
    '- mesurer le temps et le coût',
    '',
    '## Pourquoi garder une trace',
    'Une note courte vaut mieux qu\'un long document',
    'que personne ne relit. Un exemple, une erreur,',
    'une solution, et la date.',
    '',
    '## À faire',
    '- [x] relire le plan',
    '- [ ] ajouter un schéma',
    '- [ ] publier',
  ]],
  ['plan.md', [
    '# Plan de l\'article',
    '',
    '1. Le problème',
    '2. La solution retenue',
    '3. Le code, pas à pas',
    '4. Les erreurs rencontrées',
    '5. Ce que je referais autrement',
    '',
    '> Un lecteur pressé doit comprendre',
    '> en trois phrases ce qu\'il va apprendre.',
    '',
    '## Exemple',
    '    def resume(texte):',
    '        return texte[:200]',
    '',
    '## Liens utiles',
    '- documentation officielle',
    '- dépôt d\'exemple',
  ]],
];

const THEMES = {
  home: {
    name: 'views',
    base: '#16233f',
    glowA: '#2563eb', glowB: '#7c3aed',
    panel: '#22365f', bar: '#2d4a7e', stroke: '#5b7bb5',
    text: '#e2ecff', num: '#8aa4d6', kw: '#4ee0ff', str: '#d3a6ff', file: '#bcd0f5',
    files: HOME_FILES, sizes: [34, 30], python: true,
  },
  blog: {
    name: 'blog',
    base: '#241a3f',
    glowA: '#7c3aed', glowB: '#f59e0b',
    panel: '#352757', bar: '#4a3578', stroke: '#8a6fc4',
    text: '#f1e9ff', num: '#a794d6', kw: '#ffcf70', str: '#ffa8d4', file: '#dccdf7',
    files: BLOG_FILES, sizes: [34, 32], python: false,
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KEYWORDS = /\b(from|import|def|class|return|try|except|raise|for|in|if|else|with|as|path|True|False|None)\b/g;

function colorize(text, th) {
  let html = esc(text);
  if (th.python) {
    html = html.replace(/("[^"]*")/g, `<tspan fill="${th.str}">$1</tspan>`);
    return html.replace(KEYWORDS, `<tspan fill="${th.kw}">$1</tspan>`);
  }
  if (/^#/.test(text)) return `<tspan fill="${th.kw}" font-weight="bold">${html}</tspan>`;
  if (/^(\s*[-\d>])/.test(text) || /^\s*-/.test(text)) return html.replace(/^(\s*(?:[-\d.>]+|\[.\])\s?)/, `<tspan fill="${th.str}">$1</tspan>`);
  return html;
}

function panel(file, lines, x, y, w, size, rot, th) {
  const lh = size * 1.55;
  const h = lines.length * lh + 130;
  const numbers = lines.map((_, i) => `<text x="22" y="${120 + i * lh + size}" font-size="${size}" fill="${th.num}">${i + 1}</text>`).join('');
  const rows = lines.map((l, i) => `<text x="76" y="${120 + i * lh + size}" font-size="${size}" xml:space="preserve">${colorize(l, th)}</text>`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect width="${w}" height="${h}" rx="14" fill="${th.panel}" stroke="${th.stroke}" stroke-width="3"/>
    <rect width="${w}" height="76" rx="14" fill="${th.bar}"/>
    <circle cx="36" cy="38" r="9" fill="#ff7a7a"/><circle cx="68" cy="38" r="9" fill="#ffd166"/><circle cx="100" cy="38" r="9" fill="#6ee7a0"/>
    <text x="140" y="48" font-size="${size}" fill="${th.file}">${file}</text>
    <g fill="${th.text}" font-family="Consolas, 'DejaVu Sans Mono', monospace">${numbers}${rows}</g>
  </g>`;
}

function makeSvg(th) {
  const [a, b] = th.files;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Consolas, 'DejaVu Sans Mono', monospace">
<defs>
  <filter id="blur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="60"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.07 0"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="${th.base}"/>
<g filter="url(#glow)" opacity="0.55">
  <ellipse cx="640" cy="620" rx="760" ry="520" fill="${th.glowA}"/>
  <ellipse cx="1850" cy="860" rx="700" ry="480" fill="${th.glowB}"/>
</g>
<g filter="url(#blur)">
${panel(a[0], a[1], 110, 70, 1180, th.sizes[0], -0.6, th)}
${panel(b[0], b[1], 1330, 190, 1020, th.sizes[1], 0.5, th)}
</g>
<rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;
}

const lin = (v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

for (const [folder, th] of [['home', THEMES.home], ['blog', THEMES.blog]]) {
  const out = fileURLToPath(new URL(`../src/assets/backgrounds/${folder}/hero.webp`, import.meta.url));
  mkdirSync(new URL(`../src/assets/backgrounds/${folder}/`, import.meta.url), { recursive: true });
  const img = sharp(Buffer.from(makeSvg(th)));
  await img.clone().webp({ quality: 62, effort: 6 }).toFile(out);

  // Contrôle du contraste : zone la plus claire (99,9e centile) une fois le voile posé.
  const { data } = await sharp(out).resize(480).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const lums = [];
  for (let i = 0; i < data.length; i += 3) {
    const v = [0, 1, 2].map((k) => data[i + k] * (1 - VEIL) + BG[k] * VEIL);
    lums.push(lum(v[0], v[1], v[2]));
  }
  lums.sort((x, y) => x - y);
  const mean = lums.reduce((s, x) => s + x, 0) / lums.length;
  const p999 = lums[Math.floor(lums.length * 0.999)];
  const muted = lum(154, 159, 168);
  const ink = lum(242, 243, 245);
  console.log(`${folder}: ${out}`);
  console.log(`  luminance moyenne ${mean.toFixed(3)}, zone la plus claire ${p999.toFixed(3)}`);
  console.log(`  contraste texte gris (muted) : ${contrast(muted, p999).toFixed(2)} sur la zone la plus claire, ${contrast(muted, mean).toFixed(2)} en moyenne (cible AA : 4.5)`);
  console.log(`  contraste texte clair (ink)  : ${contrast(ink, p999).toFixed(2)} sur la zone la plus claire`);
}
