import type { Priority, Theme, VocabItem } from './types'
import { CORE_VOCAB } from './vocab-core'
import { FOOD_VOCAB } from './vocab-food'
import { TRAVEL_VOCAB } from './vocab-travel'
import { MENU_ENTRIES } from './menu'
import { DIALOGUES } from './dialogues'
import { N5_KANJI } from './n5-kanji'
import { CLOZE } from './cloze'

export const VOCAB: VocabItem[] = [...CORE_VOCAB, ...FOOD_VOCAB, ...TRAVEL_VOCAB]

export type CardKind =
  | 'reconnaissance'
  | 'production'
  | 'menu'
  | 'phrase'
  | 'kanji'
  | 'trou'
  | 'ecoute'

export interface Card {
  /** Identifiant stable : c'est la clé du stockage SRS. Ne jamais le changer. */
  id: string
  kind: CardKind
  theme: Theme
  priority: Priority
  /** Ce qu'on affiche en premier */
  front: string
  /** La réponse attendue */
  back: string
  /** Lecture en kana, affichée avec la réponse */
  kana: string
  romaji: string
  note?: string
  /** Sert à la synthèse vocale : toujours du japonais */
  speak: string
  /** Renseigné pour les cartes issues d'un dialogue — sert au filtrage par le plan. */
  dialogueId?: string
  /** Renseigné pour les cartes de kanji — elles n'entrent en révision
   *  que si la leçon N5 correspondante a été activée. */
  lessonId?: string
  /** Forme écrite, pour les cartes où le recto ne montre pas le japonais. */
  jp?: string
}

export const KIND_LABEL: Record<CardKind, string> = {
  reconnaissance: 'Japonais → français',
  production: 'Français → japonais',
  menu: 'Kanji de menu',
  phrase: 'Phrase à produire',
  kanji: 'Kanji N5',
  trou: 'Grammaire en contexte',
  ecoute: 'Compréhension orale',
}

function vocabCards(): Card[] {
  const out: Card[] = []
  for (const v of VOCAB) {
    out.push({
      id: `${v.id}:r`,
      kind: 'reconnaissance',
      theme: v.theme,
      priority: v.priority,
      front: v.jp,
      back: v.fr,
      kana: v.kana,
      romaji: v.romaji,
      note: v.note,
      speak: v.kana.split(' / ')[0],
    })
    out.push({
      id: `${v.id}:p`,
      kind: 'production',
      theme: v.theme,
      priority: v.priority,
      front: v.fr,
      back: v.jp,
      kana: v.kana,
      romaji: v.romaji,
      note: v.note,
      speak: v.kana.split(' / ')[0],
    })
  }
  return out
}

function menuCards(): Card[] {
  return MENU_ENTRIES.map((m) => ({
    id: `${m.id}:m`,
    kind: 'menu' as const,
    theme: 'nourriture' as const,
    priority: 1 as const,
    front: m.jp,
    back: m.fr,
    kana: m.kana,
    romaji: m.romaji,
    note: m.note ?? m.examples?.map((e) => `${e.jp} (${e.kana}) — ${e.fr}`).join(' · '),
    speak: m.kana.split(' / ')[0],
  }))
}

function phraseCards(): Card[] {
  const out: Card[] = []
  for (const d of DIALOGUES) {
    if (!d.keyPhrases) continue
    for (const phrase of d.keyPhrases) {
      // Les tildes sont des marques de gabarit, absentes des répliques réelles.
      const needle = phrase.replace(/[〜~]/g, '')
      // Seules les répliques « toi » deviennent des cartes de production :
      // les répliques du personnel sont à reconnaître, pas à produire.
      const line = d.lines.find((l) => l.who === 'toi' && l.jp.includes(needle))
      if (!line) {
        if (import.meta.env.DEV) {
          console.warn(`[cards] keyPhrase orpheline dans « ${d.title} » : ${phrase}`)
        }
        continue
      }
      out.push({
        id: `${d.id}:${phrase}:f`,
        kind: 'phrase',
        theme: d.theme,
        priority: d.priority,
        front: line.fr,
        back: line.jp,
        kana: line.kana,
        romaji: line.romaji,
        note: line.note ?? `Dialogue : ${d.title}`,
        speak: line.kana,
        dialogueId: d.id,
      })
    }
  }
  return out
}

/**
 * Une carte par kanji : le caractère d'un côté, son sens et ses lectures de l'autre.
 * La lecture prononcée est celle du premier exemple, jamais la lecture isolée —
 * un kanji hors contexte n'a pas de prononciation unique.
 */
function kanjiCards(): Card[] {
  const out: Card[] = []
  for (const lesson of N5_KANJI) {
    for (const k of lesson.chars) {
      const readings = [...k.on, ...k.kun].join(' · ')
      out.push({
        id: `k-${k.char}:k`,
        kind: 'kanji',
        theme: 'kanji',
        priority: 1,
        front: k.char,
        back: k.meaning,
        kana: readings,
        romaji: readings,
        note: k.note ?? k.examples.map((e) => `${e.jp} (${e.kana}) — ${e.fr}`).join(' · '),
        speak: k.examples[0]?.kana ?? '',
        lessonId: lesson.id,
      })
    }
  }
  return out
}

/** Cartes à trou : produire l'élément grammatical manquant dans une phrase réelle. */
function clozeCards(): Card[] {
  return CLOZE.map((c) => ({
    id: `${c.id}:c`,
    kind: 'trou' as const,
    theme: c.theme,
    priority: 1 as const,
    front: c.jp.replace('{}', '____'),
    back: c.answer,
    kana: c.kana,
    romaji: c.fr,
    note: c.why,
    speak: c.kana,
  }))
}

/**
 * Cartes d'écoute : le japonais n'est jamais affiché avant la réponse.
 * Construites sur des répliques de dialogue plutôt que des mots isolés —
 * c'est une phrase entière qu'on doit saisir au comptoir.
 */
function listeningCards(): Card[] {
  const out: Card[] = []
  for (const d of DIALOGUES) {
    for (const [i, line] of d.lines.entries()) {
      out.push({
        id: `${d.id}:${i}:e`,
        kind: 'ecoute',
        theme: d.theme,
        priority: d.priority,
        front: '', // rien à lire : tout se joue à l'oreille
        back: line.fr,
        kana: line.kana,
        romaji: line.romaji,
        note: line.note ?? `Dialogue : ${d.title}`,
        speak: line.kana,
        dialogueId: d.id,
        jp: line.jp,
      })
    }
  }
  return out
}

export const ALL_CARDS: Card[] = [
  ...vocabCards(),
  ...menuCards(),
  ...phraseCards(),
  ...kanjiCards(),
  ...clozeCards(),
  ...listeningCards(),
]

export const CARDS_BY_ID = new Map(ALL_CARDS.map((c) => [c.id, c]))

/**
 * Les cartes sont réparties en paquets indépendants, à la façon d'Anki :
 * chaque paquet a sa propre file, son propre quota de nouvelles cartes et
 * ses propres compteurs. Réviser le N5 ne perturbe pas la préparation du voyage.
 */
export type DeckId = 'voyage' | 'n5' | 'ecoute'

export const DECKS: { id: DeckId; label: string; jp: string; blurb: string }[] = [
  {
    id: 'voyage',
    label: 'Voyage',
    jp: '旅行',
    blurb:
      'Vocabulaire, kanji de menu, phrases de situation et grammaire en contexte. Le paquet à tenir à jour pour janvier.',
  },
  {
    id: 'n5',
    label: 'Kanji N5',
    jp: '漢字',
    blurb: 'Les caractères des leçons que tu as activées, avec lectures et mots d\'exemple.',
  },
  {
    id: 'ecoute',
    label: 'Écoute',
    jp: '聴解',
    blurb: 'Tu entends, tu comprends — sans voir le texte. La moitié d\'une conversation se joue là.',
  },
]

export function deckOf(card: Card): DeckId {
  if (card.kind === 'kanji') return 'n5'
  if (card.kind === 'ecoute') return 'ecoute'
  return 'voyage'
}

/** Position d'origine dans les listes : sert de départage pour respecter l'ordre d'écriture. */
const AUTHOR_INDEX = new Map(ALL_CARDS.map((c, i) => [c.id, i]))

/**
 * Ordre d'introduction : priorité d'abord, puis reconnaissance avant production
 * (comprendre un mot est toujours plus facile que le produire), puis l'ordre
 * dans lequel les listes sont écrites — qui est pédagogique, pas alphabétique.
 */
export function defaultOrder(cards: Card[]): Card[] {
  const kindWeight: Record<CardKind, number> = {
    reconnaissance: 0,
    kanji: 1,
    menu: 2,
    phrase: 3,
    // La grammaire en contexte et l'écoute viennent après la reconnaissance :
    // produire une particule ou saisir une phrase à l'oreille suppose d'avoir
    // déjà rencontré les mots.
    trou: 4,
    ecoute: 5,
    production: 6,
  }
  return [...cards].sort(
    (a, b) =>
      a.priority - b.priority ||
      kindWeight[a.kind] - kindWeight[b.kind] ||
      AUTHOR_INDEX.get(a.id)! - AUTHOR_INDEX.get(b.id)!,
  )
}
