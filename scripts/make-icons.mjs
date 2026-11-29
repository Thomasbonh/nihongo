/**
 * Génère les icônes PWA depuis un SVG tracé (pas de texte : les polices japonaises
 * ne sont pas garanties dans le moteur de rendu SVG de sharp).
 * Motif : disque rouge sur fond encre, lisible à 48 px comme à 512 px.
 *
 * Usage : node scripts/make-icons.mjs
 * sharp est emprunté à un projet voisin pour éviter une dépendance de plus ici.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const sharp = require('sharp')

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public')

/** @param {number} size @param {boolean} maskable */
function svg(size, maskable) {
  // Une icône « maskable » peut être rognée en cercle : on garde le motif
  // dans les 80 % centraux pour qu'il survive au rognage.
  const r = maskable ? size * 0.26 : size * 0.32
  const cy = maskable ? size / 2 : size * 0.47
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#23201c"/>
  <circle cx="${size / 2}" cy="${cy}" r="${r}" fill="#c1443a"/>
  ${maskable ? '' : `<rect x="${size * 0.3}" y="${size * 0.83}" width="${size * 0.4}" height="${size * 0.045}" rx="${size * 0.022}" fill="#e8ddcd"/>`}
</svg>`
}

const targets = [
  { file: 'icon-192.png', size: 192, maskable: false },
  { file: 'icon-512.png', size: 512, maskable: false },
  { file: 'icon-maskable-512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
  { file: 'favicon-32.png', size: 32, maskable: false },
]

await mkdir(out, { recursive: true })

for (const t of targets) {
  const png = await sharp(Buffer.from(svg(t.size, t.maskable))).png({ compressionLevel: 9 }).toBuffer()
  await writeFile(join(out, t.file), png)
  console.log(`${t.file} — ${(png.length / 1024).toFixed(1)} ko`)
}

console.log('Icônes générées dans public/')
