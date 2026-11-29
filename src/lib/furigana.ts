import { KANJI_INDEX, isKanji } from '../data/n5-kanji'

/**
 * Alignement écriture ↔ lecture, pour afficher la prononciation qu'un kanji
 * prend DANS un mot donné — et non la liste de ses lectures possibles.
 *
 * On ne dispose pas d'analyseur morphologique, mais on a les deux faces du mot :
 * la forme écrite (話してください) et sa lecture complète (はなしてください).
 * Les kana présents dans la forme écrite servent de points d'ancrage : ce qui
 * reste entre deux ancres est la lecture du groupe de kanji intercalé.
 */

export interface Segment {
  /** Le fragment tel qu'il est écrit */
  text: string
  /** Lecture en kana — renseignée pour les fragments en kanji uniquement */
  reading?: string
  isKanji: boolean
}

const KATA_START = 0x30a1
const KATA_END = 0x30f6

/** Les lectures ON sont stockées en katakana ; l'alignement travaille en hiragana. */
export function toHiragana(s: string): string {
  let out = ''
  for (const ch of s) {
    const c = ch.codePointAt(0)!
    out += c >= KATA_START && c <= KATA_END ? String.fromCodePoint(c - 0x60) : ch
  }
  return out
}

/** Les katakana d'un mot doivent s'apparier avec eux-mêmes ou leur hiragana. */
function kanaEqual(a: string, b: string): boolean {
  return a === b || toHiragana(a) === toHiragana(b)
}

/**
 * Découpe `jp` en fragments, en attribuant à chaque groupe de kanji la portion
 * de `kana` qui lui correspond. Renvoie null si les deux faces ne s'accordent
 * pas — mieux vaut ne rien afficher qu'une lecture inventée.
 */
/**
 * 々 répète le caractère précédent (時々 = ときどき) : il appartient donc au
 * groupe de kanji et n'est pas un ancrage en kana.
 */
const REPEAT_MARK = '々'

function opaque(ch: string): boolean {
  return isKanji(ch) || ch === REPEAT_MARK
}

export function alignFurigana(jp: string, kana: string): Segment[] | null {
  // Les entrées à lectures alternatives (« なに / なん ») ne sont pas alignables.
  if (/[/／]/.test(jp) || /[/／]/.test(kana)) return null

  const chars = [...jp]
  const reading = [...kana]

  /**
   * Alignement par retour sur trace. Une recherche gloutonne du premier ancrage
   * échouait dès que le kana d'ancrage apparaissait AUSSI dans la lecture du
   * kanji précédent : 五つ (いつつ) plaçait l'ancre つo sur le つ de いつ, puis
   * butait sur la fin. On essaie donc chaque position d'ancrage possible et on
   * retient la première qui permet d'aligner tout le reste.
   */
  const walk = (i: number, j: number): Segment[] | null => {
    if (i >= chars.length) return j === reading.length ? [] : null

    if (!opaque(chars[i])) {
      // Fragment de kana : il doit se retrouver tel quel dans la lecture.
      const start = i
      let k = j
      let p = i
      while (p < chars.length && !opaque(chars[p])) {
        if (k >= reading.length || !kanaEqual(chars[p], reading[k])) return null
        p++
        k++
      }
      const rest = walk(p, k)
      return rest && [{ text: chars.slice(start, p).join(''), isKanji: false }, ...rest]
    }

    // Groupe de kanji : sa lecture s'étend jusqu'au prochain ancrage en kana.
    const start = i
    let p = i
    while (p < chars.length && opaque(chars[p])) p++
    const group = chars.slice(start, p).join('')

    if (p >= chars.length) {
      // Le groupe termine le mot : il prend tout le reste de la lecture.
      if (j >= reading.length) return null
      return [{ text: group, reading: reading.slice(j).join(''), isKanji: true }]
    }

    // Un groupe de kanji consomme au moins un kana, d'où le départ à j + 1.
    const anchor = chars[p]
    for (let k = j + 1; k < reading.length; k++) {
      if (!kanaEqual(anchor, reading[k])) continue
      const rest = walk(p, k)
      if (rest) {
        return [{ text: group, reading: reading.slice(j, k).join(''), isKanji: true }, ...rest]
      }
    }
    return null
  }

  return walk(0, 0)
}

/**
 * Variantes admises d'une lecture de dictionnaire : le japonais altère le son
 * d'un kanji en composition. Sans ça, 学校 (がっこう) ne se découperait pas,
 * puisque 学 est répertorié がく et non がっ.
 */
function variants(base: string): string[] {
  const out = new Set<string>([base])
  // Gémination : la dernière syllabe devient っ (いち→いっ, がく→がっ).
  if (/[つちくきぷ]$/.test(base)) out.add(base.slice(0, -1) + 'っ')
  // Sonorisation de l'initiale (rendaku) : か→が, さ→ざ, た→だ, は→ば.
  const voiced: Record<string, string> = {
    か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご',
    さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ',
    た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど',
    は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ',
  }
  const semi: Record<string, string> = { は: 'ぱ', ひ: 'ぴ', ふ: 'ぷ', へ: 'ぺ', ほ: 'ぽ' }
  for (const v of [...out]) {
    const first = v[0]
    if (voiced[first]) out.add(voiced[first] + v.slice(1))
    if (semi[first]) out.add(semi[first] + v.slice(1))
  }
  return [...out]
}

/** Lectures connues d'un kanji, normalisées en hiragana avec leurs variantes. */
function candidates(char: string): string[] {
  const entry = KANJI_INDEX.get(char)
  if (!entry) return []
  const base = [...entry.on, ...entry.kun].map(toHiragana)
  // Les plus longues d'abord : évite qu'une lecture courte capture à tort.
  return [...new Set(base.flatMap(variants))].sort((a, b) => b.length - a.length)
}

/**
 * Tente de répartir la lecture d'un groupe de kanji entre ses caractères, à
 * partir des lectures connues. Renvoie null pour les lectures irrégulières
 * (一人 → ひとり, 大人 → おとな), qu'il vaut mieux présenter en bloc.
 */
export function splitGroup(group: string, reading: string): string[] | null {
  const chars = [...group]
  if (chars.length === 1) return [reading]

  const walk = (ci: number, pos: number): string[] | null => {
    if (ci === chars.length) return pos === reading.length ? [] : null
    for (const cand of candidates(chars[ci])) {
      if (!reading.startsWith(cand, pos)) continue
      const rest = walk(ci + 1, pos + cand.length)
      if (rest) return [cand, ...rest]
    }
    return null
  }
  return walk(0, 0)
}

export interface KanjiReading {
  char: string
  /** Lecture dans ce mot précis. Absente si la lecture n'a pu être attribuée. */
  reading?: string
  /** Vrai quand la lecture porte sur un groupe et non sur ce seul caractère. */
  grouped?: boolean
  /** Le groupe entier, renseigné uniquement si `grouped`. */
  group?: string
}

/**
 * Lecture contextuelle de chaque kanji d'un mot, dans l'ordre d'écriture.
 * C'est ce que consomme l'affichage de la glose.
 */
export function readingsInWord(jp: string, kana: string): KanjiReading[] {
  const segments = alignFurigana(jp, kana)
  if (!segments) {
    // Alignement impossible : on liste les kanji sans lecture contextuelle.
    // Ne jamais deviner — une fausse lecture enseignerait une faute.
    return [...jp].filter(isKanji).map((char) => ({ char }))
  }

  const out: KanjiReading[] = []
  for (const seg of segments) {
    if (!seg.isKanji || !seg.reading) continue
    const chars = [...seg.text]
    const split = splitGroup(seg.text, seg.reading)
    if (split) {
      chars.forEach((char, idx) => out.push({ char, reading: split[idx] }))
    } else {
      chars.forEach((char) =>
        out.push({ char, reading: seg.reading, grouped: true, group: seg.text }),
      )
    }
  }
  return out
}
