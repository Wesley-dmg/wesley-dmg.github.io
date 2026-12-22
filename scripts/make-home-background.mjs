// Fabrique le fond provisoire de l'accueil : src/assets/backgrounds/home/hero.webp
// Un écran sombre avec du code Python/Django, flou et assombri, d'allure brute. Code court, neutre, sans secret.
// Usage : node scripts/make-home-background.mjs
// Pour changer de fond, remplacer simplement hero.webp (voir CLAUDE.md) : ce script n'est plus nécessaire.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const W = 2400;
const H = 1500;
const OUT = fileURLToPath(new URL('../src/assets/backgrounds/home/hero.webp', import.meta.url));

// Code d'exemple générique (aucune donnée réelle).
const FILES = [
  [
    'views.py',
    [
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
    ],
  ],
  [
    'tasks.py',
    [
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
    ],
  ],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const KEYWORDS = /\b(from|import|def|class|return|try|except|raise|for|in|if|else|with|as|path|True|False|None)\b/g;

// Colorie très simplement : mots-clés cyan, chaînes violettes, le reste gris clair.
function line(text, x, y, size) {
  let html = esc(text);
  html = html.replace(/(&quot;|"[^"]*")/g, (m) => (m.startsWith('"') ? `<tspan fill="#c084fc">${m}</tspan>` : m));
  html = html.replace(KEYWORDS, '<tspan fill="#22d3ee">$1</tspan>');
  return `<text x="${x}" y="${y}" font-size="${size}" xml:space="preserve">${html}</text>`;
}

function panel(file, lines, x, y, w, size, rot) {
  const lh = size * 1.55;
  const h = lines.length * lh + 120;
  const rows = lines.map((l, i) => line(l, 70, 120 + i * lh + size, size)).join('');
  const numbers = lines.map((_, i) => `<text x="22" y="${120 + i * lh + size}" font-size="${size}" fill="#64748b">${i + 1}</text>`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect width="${w}" height="${h}" rx="10" fill="#0b1220" stroke="#334155" stroke-width="2"/>
    <rect width="${w}" height="74" rx="10" fill="#111a2c"/>
    <text x="30" y="48" font-size="${size}" fill="#94a3b8">${file}</text>
    <g fill="#cbd5e1" font-family="Consolas, 'DejaVu Sans Mono', monospace">${numbers}${rows}</g>
  </g>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Consolas, 'DejaVu Sans Mono', monospace">
<defs>
  <filter id="blur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3.2"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0"/></filter>
  <linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070d" stop-opacity="0.35"/><stop offset="1" stop-color="#05070d" stop-opacity="0.7"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="#070b14"/>
<g filter="url(#blur)">
${panel(FILES[0][0], FILES[0][1], 110, 70, 1180, 34, -0.6)}
${panel(FILES[1][0], FILES[1][1], 1330, 190, 1020, 30, 0.5)}
</g>
<rect width="${W}" height="${H}" fill="url(#dark)"/>
<rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;

mkdirSync(new URL('../src/assets/backgrounds/home/', import.meta.url), { recursive: true });
await sharp(Buffer.from(svg)).webp({ quality: 60, effort: 6 }).toFile(OUT);
console.log('Fond écrit :', OUT);
