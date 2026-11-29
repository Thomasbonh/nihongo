/**
 * Lecture des nombres japonais en kana, avec les irrégularités phonétiques.
 * Nécessaire pour l'exercice d'écoute des prix et des horaires : c'est le point
 * le plus dur à l'oreille, et les irrégularités sont précisément là où on décroche.
 */

const ONES = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう']

/** 100, 300, 600 et 800 sont irréguliers. */
const HUNDREDS = [
  '',
  'ひゃく',
  'にひゃく',
  'さんびゃく',
  'よんひゃく',
  'ごひゃく',
  'ろっぴゃく',
  'ななひゃく',
  'はっぴゃく',
  'きゅうひゃく',
]

/** 3 000 et 8 000 sont irréguliers. */
const THOUSANDS = [
  '',
  'せん',
  'にせん',
  'さんぜん',
  'よんせん',
  'ごせん',
  'ろくせん',
  'ななせん',
  'はっせん',
  'きゅうせん',
]

/** Nombre entier (1 à 99 999) en kana. */
export function numberToKana(n: number): string {
  if (n === 0) return 'ゼロ'
  let out = ''

  const man = Math.floor(n / 10000)
  if (man > 0) {
    // 10 000 se dit いちまん, jamais まん seul.
    out += (man === 1 ? 'いち' : ONES[man]) + 'まん'
  }

  const rest = n % 10000
  const th = Math.floor(rest / 1000)
  const hu = Math.floor((rest % 1000) / 100)
  const te = Math.floor((rest % 100) / 10)
  const on = rest % 10

  out += THOUSANDS[th]
  out += HUNDREDS[hu]
  if (te > 0) out += (te === 1 ? '' : ONES[te]) + 'じゅう'
  out += ONES[on]

  return out
}

export function priceToKana(yen: number): string {
  return `${numberToKana(yen)}えん`
}

/** 4時 = よじ, 7時 = しちじ, 9時 = くじ. */
const HOURS = [
  '',
  'いちじ',
  'にじ',
  'さんじ',
  'よじ',
  'ごじ',
  'ろくじ',
  'しちじ',
  'はちじ',
  'くじ',
  'じゅうじ',
  'じゅういちじ',
  'じゅうにじ',
]

/** L'alternance ふん / ぷん dépend du chiffre des unités. */
const ONES_MINUTE = [
  '',
  'いっぷん',
  'にふん',
  'さんぷん',
  'よんぷん',
  'ごふん',
  'ろっぷん',
  'ななふん',
  'はっぷん',
  'きゅうふん',
]

export function minutesToKana(m: number): string {
  if (m === 0) return ''
  const tens = Math.floor(m / 10)
  const ones = m % 10
  if (ones === 0) {
    // 10分 じゅっぷん, 30分 さんじゅっぷん — la syllabe じゅう devient じゅっ.
    return (tens === 1 ? '' : ONES[tens]) + 'じゅっぷん'
  }
  const prefix = tens === 0 ? '' : (tens === 1 ? '' : ONES[tens]) + 'じゅう'
  return prefix + ONES_MINUTE[ones]
}

export function timeToKana(h: number, m: number): string {
  if (m === 30) return `${HOURS[h]}はん`
  return HOURS[h] + minutesToKana(m)
}

/** Format écrit, pour afficher la réponse attendue. */
export function timeToText(h: number, m: number): string {
  return `${h}時${m === 0 ? '' : `${m}分`}`
}

function randInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1))
}

export interface NumberQuestion {
  /** Ce qui est prononcé */
  kana: string
  /** La bonne réponse, en chiffres */
  answer: string
  /** Trois leurres plausibles */
  decoys: string[]
  hint: string
}

/** Prix réaliste : les montants qu'on voit vraiment sur une carte ou un ticket. */
export function makePriceQuestion(): NumberQuestion {
  const tier = randInt(1, 3)
  const yen =
    tier === 1
      ? randInt(1, 9) * 100 + randInt(0, 9) * 10 + 8 // 108, 480, 968…
      : tier === 2
        ? randInt(1, 9) * 1000 + randInt(0, 9) * 100 + randInt(0, 9) * 10
        : randInt(1, 4) * 10000 + randInt(0, 9) * 1000 + randInt(0, 9) * 100

  const fmt = (n: number) => `${n.toLocaleString('fr-FR').replace(/ | /g, ' ')} ¥`
  // Les leurres attaquent les confusions réelles : ordre de grandeur (万 vs 千)
  // et chiffre des centaines, les deux pièges de l'écoute des prix.
  const decoys = new Set<string>()
  const candidates = [
    yen * 10,
    Math.max(1, Math.floor(yen / 10)),
    yen + (yen < 1000 ? 100 : 1000),
    Math.max(1, yen - (yen < 1000 ? 100 : 1000)),
    yen + 10,
  ]
  for (const c of candidates) {
    if (c !== yen && decoys.size < 3) decoys.add(fmt(c))
  }
  return {
    kana: priceToKana(yen),
    answer: fmt(yen),
    decoys: [...decoys],
    hint: 'Le japonais compte par tranches de 10 000 (万) : écoute d\'abord l\'ordre de grandeur.',
  }
}

/** Horaire, comme annoncé en gare ou pour un service d'hôtel. */
export function makeTimeQuestion(): NumberQuestion {
  const h = randInt(1, 12)
  const m = [0, 5, 10, 15, 20, 30, 40, 45, 50][randInt(0, 8)]
  const fmt = (hh: number, mm: number) => `${hh} h ${String(mm).padStart(2, '0')}`
  const decoys = new Set<string>()
  const candidates: [number, number][] = [
    [h === 12 ? 1 : h + 1, m],
    [h, m === 0 ? 30 : 0],
    [h === 1 ? 12 : h - 1, m],
    [h, m === 15 ? 50 : 15],
  ]
  for (const [hh, mm] of candidates) {
    const s = fmt(hh, mm)
    if (s !== fmt(h, m) && decoys.size < 3) decoys.add(s)
  }
  return {
    kana: timeToKana(h, m),
    answer: fmt(h, m),
    decoys: [...decoys],
    hint: 'Pièges d\'horaire : 4時 = よじ, 7時 = しちじ, 9時 = くじ. 半 = et demie.',
  }
}
