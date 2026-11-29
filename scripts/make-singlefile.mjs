/**
 * Assemble le build dans un unique fichier HTML autonome, sans requête externe.
 * Destiné à être publié comme Artifact : la page y est insérée dans un squelette
 * fourni par l'hôte, donc on n'émet ni doctype ni <html>/<head>/<body>.
 *
 * Usage : node scripts/make-singlefile.mjs [chemin-de-sortie]
 */
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const outPath = process.argv[2] ?? join(root, 'dist', 'nihongo-single.html')

const assets = await readdir(join(dist, 'assets'))
const cssFile = assets.find((f) => f.endsWith('.css'))
const jsFile = assets.find((f) => f.endsWith('.js'))
if (!cssFile || !jsFile) throw new Error('Build introuvable : lance `npm run build` d\'abord.')

const css = await readFile(join(dist, 'assets', cssFile), 'utf8')
let js = await readFile(join(dist, 'assets', jsFile), 'utf8')

// Le service worker n'a pas de sens ici : la page n'est pas servie depuis sa propre origine.
js = js.replace(/navigator\.serviceWorker\.register\("\/sw\.js"\)/g, 'Promise.reject()')

// `</script>` dans une chaîne JS refermerait la balise du document.
const safeJs = js.replace(/<\/script>/gi, '<\\/script>')

const html = `<title>Nihongo — objectif Japon</title>
<style>
${css}
</style>
<div id="root"></div>
<script type="module">
${safeJs}
</script>
`

await writeFile(outPath, html, 'utf8')
console.log(`${outPath} — ${(Buffer.byteLength(html) / 1024).toFixed(0)} ko`)
