// Prépare une photo de fond : la recadre en 2400 x 1500 (16:10), l'enregistre en WebP léger
// dans src/assets/backgrounds/<home|blog>/hero.webp, et affiche le contraste du texte sur la zone la plus claire.
// Usage : node scripts/prepare-background.mjs <photo.jpg> <home|blog> [luminosité] [saturation]
// Exemple : node scripts/prepare-background.mjs C:/photos/bureau.jpg home 0.9 1.1
// Pour changer un fond plus tard (image Canva), il suffit de remplacer hero.webp : ce script est facultatif.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const [input, page, brightness = '1', saturation = '1'] = process.argv.slice(2);
if (!input || !['home', 'blog'].includes(page)) {
  console.error('Usage : node scripts/prepare-background.mjs <photo> <home|blog> [luminosité] [saturation]');
  process.exit(1);
}

const VEIL = 0.4; // doit rester égal au voile de .page-backdrop::after dans hud.css
const BG = [5, 7, 13];
const out = fileURLToPath(new URL(`../src/assets/backgrounds/${page}/hero.webp`, import.meta.url));
mkdirSync(new URL(`../src/assets/backgrounds/${page}/`, import.meta.url), { recursive: true });

await sharp(input)
  .rotate()
  .resize(2400, 1500, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: Number(brightness), saturation: Number(saturation) })
  .webp({ quality: 66, effort: 6 })
  .toFile(out);

const lin = (v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const { data } = await sharp(out).resize(480).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const lums = [];
for (let i = 0; i < data.length; i += 3) {
  const v = [0, 1, 2].map((k) => data[i + k] * (1 - VEIL) + BG[k] * VEIL);
  lums.push(lum(v[0], v[1], v[2]));
}
lums.sort((x, y) => x - y);
const mean = lums.reduce((s, x) => s + x, 0) / lums.length;
const p99 = lums[Math.floor(lums.length * 0.99)];
const muted = lum(154, 159, 168);
const ink = lum(242, 243, 245);
console.log(`${page}: ${out}`);
console.log(`  luminance moyenne ${mean.toFixed(3)}, 99e centile ${p99.toFixed(3)}`);
console.log(`  texte gris (muted) : ${contrast(muted, mean).toFixed(2)} en moyenne, ${contrast(muted, p99).toFixed(2)} sur les zones claires (cible AA : 4.5)`);
console.log(`  texte clair (ink)  : ${contrast(ink, p99).toFixed(2)} sur les zones claires`);
