// Fabrique les icônes de l'application (PWA) et le favicon à partir du logo WD. Usage : node scripts/make-icons.mjs
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const LINE = 'M6 18 15 46 24 24 33 46 42 18H45C61 18 61 46 45 46H33';
/** Logo sur fond café ; `scale` réduit le tracé (zone sûre des icônes « maskable »), `radius` arrondit le fond. */
const tile = (scale, radius) => {
  const shift = 32 - 32 * scale;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#43260f"/><stop offset=".5" stop-color="#8a5732"/><stop offset="1" stop-color="#43260f"/></linearGradient></defs><rect width="64" height="64" rx="${radius}" fill="url(#c)"/><path transform="translate(${shift} ${shift}) scale(${scale})" d="${LINE}" fill="none" stroke="#f3dca8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
writeFileSync('public/favicon.svg', tile(0.86, 14));
const png = (svg, size, file) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/icons/${file}`);
await Promise.all([
  png(tile(0.82, 14), 192, 'icon-192.png'),
  png(tile(0.82, 14), 512, 'icon-512.png'),
  png(tile(0.62, 0), 512, 'maskable-512.png'),
  png(tile(0.74, 0), 180, 'apple-touch-icon.png'),
]);
