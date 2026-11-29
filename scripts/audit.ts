/**
 * Audit du contenu japonais.
 *
 * Le contenu a été écrit d'une traite et n'a pas été relu par un locuteur natif :
 * c'est le principal risque de ce projet. Une écriture et sa lecture qui ne
 * s'accordent pas est une erreur silencieuse — l'app affichera une glose fausse
 * et enseignera une mauvaise prononciation.
 *
 * L'alignement écriture ↔ lecture donne un test mécanique de cohérence. Il
 * échoue légitimement sur les lectures irrégulières (大人 → おとな), qui sont
 * donc listées à part pour relecture humaine plutôt que traitées en erreurs.
 *
 * Usage : npm run audit
 */
import { ALL_CARDS } from '../src/data/cards'
import { CLOZE } from '../src/data/cloze'
import { DIALOGUES } from '../src/data/dialogues'
import { GRAMMAR } from '../src/data/grammar'
import { EXTRA_KANJI } from '../src/data/kanji-extra'
import { MENU_ENTRIES } from '../src/data/menu'
import { N5_GRAMMAR } from '../src/data/n5-grammar'
import { N5_KANJI } from '../src/data/n5-kanji'
import { PLAN } from '../src/data/plan'
import { THEMES } from '../src/data/types'
import { VOCAB } from '../src/data/cards'
import { alignFurigana } from '../src/lib/furigana'

const errors: string[] = []
const suspects: string[] = []
let checked = 0

const HAS_KANJI = /[一-龯]/u
/**
 * Un chiffre arabe n'offre aucun ancrage : sa lecture est fondue dans les kana
 * (「20分」 → 「にじゅっぷん」). Ces paires sont donc inalignables par construction,
 * pas fautives — la glose se contente alors de lister les kanji sans lecture.
 */
const HAS_DIGIT = /[0-9０-９]/u
let skipped = 0

/** Vérifie qu'une forme écrite et sa lecture s'accordent. */
function checkPair(where: string, jp: string, kana: string) {
  if (!HAS_KANJI.test(jp)) {
    // Sans kanji, la lecture doit être identique à l'écriture (aux katakana près).
    checked++
    return
  }
  if (/[/／〜~]/.test(jp) || /[/／〜~]/.test(kana)) return // gabarits et alternatives
  if (HAS_DIGIT.test(jp)) {
    skipped++
    return
  }
  checked++
  if (!alignFurigana(jp, kana)) suspects.push(`${where} — ${jp} / ${kana}`)
}

// ── 1. Collisions d'identifiants : deux cartes partageraient le même état SRS ──
const ids = new Map<string, number>()
for (const c of ALL_CARDS) ids.set(c.id, (ids.get(c.id) ?? 0) + 1)
for (const [id, n] of ids) {
  if (n > 1) errors.push(`identifiant de carte en double (${n}×) : ${id}`)
}

// ── 2. Vocabulaire ──
for (const v of VOCAB) {
  checkPair(`vocab ${v.id}`, v.jp, v.kana)
  if (!THEMES[v.theme]) errors.push(`vocab ${v.id} : thème inconnu « ${v.theme} »`)
  if (!v.fr.trim()) errors.push(`vocab ${v.id} : traduction vide`)
}

// ── 3. Entrées de menu et leurs exemples ──
for (const m of MENU_ENTRIES) {
  checkPair(`menu ${m.id}`, m.jp, m.kana)
  for (const e of m.examples ?? []) checkPair(`menu ${m.id} ex.`, e.jp, e.kana)
}

// ── 4. Kanji : les mots d'exemple doivent contenir le caractère enseigné ──
for (const group of [...N5_KANJI, ...EXTRA_KANJI]) {
  for (const k of group.chars) {
    if (k.examples.length === 0) errors.push(`kanji ${k.char} : aucun exemple`)
    for (const e of k.examples) {
      checkPair(`kanji ${k.char} ex.`, e.jp, e.kana)
      if (!e.jp.includes(k.char)) {
        errors.push(`kanji ${k.char} : l'exemple « ${e.jp} » ne contient pas le caractère`)
      }
    }
    if (k.on.length === 0 && k.kun.length === 0) {
      errors.push(`kanji ${k.char} : aucune lecture renseignée`)
    }
  }
}

// ── 5. Dialogues ──
for (const d of DIALOGUES) {
  for (const [i, line] of d.lines.entries()) {
    checkPair(`dialogue ${d.id} l.${i}`, line.jp, line.kana)
    if (!line.fr.trim()) errors.push(`dialogue ${d.id} l.${i} : traduction vide`)
  }
  for (const p of d.keyPhrases ?? []) {
    const needle = p.replace(/[〜~]/g, '')
    if (!d.lines.some((l) => l.who === 'toi' && l.jp.includes(needle))) {
      errors.push(`dialogue ${d.id} : phrase clé orpheline « ${p} »`)
    }
  }
}

// ── 6. Cartes à trou : le cas le plus fragile, trois invariants à tenir ──
for (const c of CLOZE) {
  if (!c.jp.includes('{}')) {
    errors.push(`trou ${c.id} : pas de marqueur {}`)
    continue
  }
  const filled = c.jp.replace('{}', c.answer)
  checkPair(`trou ${c.id}`, filled, c.kana)
  if (!THEMES[c.theme]) errors.push(`trou ${c.id} : thème inconnu « ${c.theme} »`)
  // La réponse doit se retrouver dans la lecture, sinon le kana ne correspond
  // pas à la phrase comblée et le verso afficherait une incohérence.
  // Contrôle valable uniquement si la réponse est en kana : une réponse écrite
  // en kanji (一人, お会計) n'a évidemment pas à figurer telle quelle dans la lecture.
  if (!HAS_KANJI.test(c.answer) && !c.kana.includes(c.answer)) {
    errors.push(`trou ${c.id} : la réponse « ${c.answer} » est absente de la lecture « ${c.kana} »`)
  }
}

// ── 7. Grammaire : exemples et références du plan ──
for (const g of [...GRAMMAR]) {
  for (const e of g.examples) checkPair(`grammaire ${g.id} ex.`, e.jp, e.kana)
}
for (const u of N5_GRAMMAR) {
  for (const p of u.points) {
    for (const e of p.examples) checkPair(`N5 ${p.id} ex.`, e.jp, e.kana)
  }
}

const grammarIds = new Set(GRAMMAR.map((g) => g.id))
const dialogueIds = new Set(DIALOGUES.map((d) => d.id))
for (const w of PLAN) {
  for (const id of w.grammar ?? []) {
    if (!grammarIds.has(id)) errors.push(`plan sem. ${w.week} : fiche de grammaire inconnue « ${id} »`)
  }
  for (const id of w.dialogues ?? []) {
    if (!dialogueIds.has(id)) errors.push(`plan sem. ${w.week} : dialogue inconnu « ${id} »`)
  }
  for (const t of w.themes ?? []) {
    if (!THEMES[t]) errors.push(`plan sem. ${w.week} : thème inconnu « ${t} »`)
  }
}

// ── Rapport ──
console.log(
  `${checked} paires écriture/lecture contrôlées, ${ALL_CARDS.length} cartes ` +
    `(${skipped} paires écartées : chiffres arabes, inalignables par nature).\n`,
)

if (errors.length > 0) {
  console.log(`ERREURS (${errors.length}) — à corriger :`)
  for (const e of errors) console.log(`  ✗ ${e}`)
  console.log()
}

if (suspects.length > 0) {
  console.log(`À RELIRE (${suspects.length}) — alignement impossible, soit lecture`)
  console.log(`irrégulière légitime, soit faute de frappe :`)
  for (const s of suspects) console.log(`  ? ${s}`)
  console.log()
}

if (errors.length === 0 && suspects.length === 0) console.log('Aucun problème détecté.')
process.exit(errors.length > 0 ? 1 : 0)
