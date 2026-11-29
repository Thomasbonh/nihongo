export type Theme =
  | 'base'
  | 'restaurant'
  | 'nourriture'
  | 'boutique'
  | 'transport'
  | 'hotel'
  | 'lieux'
  | 'social'
  | 'urgence'
  | 'nombres'
  | 'kanji'

export const THEMES: Record<Theme, { label: string; icon: string; blurb: string }> = {
  base: { label: 'Bases & politesse', icon: '🙇', blurb: 'Ce qui sort de ta bouche 50 fois par jour.' },
  restaurant: { label: 'Au restaurant', icon: '🍜', blurb: 'Entrer, commander, payer.' },
  nourriture: { label: 'Aliments & plats', icon: '🍣', blurb: 'Le vocabulaire des menus.' },
  boutique: { label: 'Boutiques & argent', icon: '🛍️', blurb: 'Konbini, souvenirs, détaxe.' },
  transport: { label: 'Trains & transports', icon: '🚄', blurb: 'Gares, billets, correspondances.' },
  hotel: { label: 'Hôtel & ryokan', icon: '🏯', blurb: 'Check-in, chambre, bains.' },
  lieux: { label: 'Lieux & directions', icon: '🧭', blurb: 'Demander et comprendre son chemin.' },
  social: { label: 'Conversation', icon: '💬', blurb: 'Small talk, se présenter, réagir.' },
  urgence: { label: 'Santé & urgences', icon: '🚑', blurb: 'À connaître sans hésiter.' },
  nombres: { label: 'Nombres, temps, compteurs', icon: '🔢', blurb: 'Prix, heures, quantités.' },
  kanji: { label: 'Kanji N5', icon: '㊗', blurb: 'Les caractères du niveau N5, leçon par leçon.' },
}

/** 1 = indispensable avant de partir, 2 = très utile, 3 = confort / bonus */
export type Priority = 1 | 2 | 3

export type Pos = 'nom' | 'verbe' | 'adjectif' | 'expression' | 'adverbe' | 'compteur'

export interface VocabItem {
  id: string
  /** Écriture normale (avec kanji si le mot s'écrit avec des kanji) */
  jp: string
  /** Lecture en kana — tu sais déjà les lire, c'est ta source principale */
  kana: string
  romaji: string
  fr: string
  theme: Theme
  priority: Priority
  pos?: Pos
  /** Piège, nuance d'usage, contexte culturel */
  note?: string
}

export interface MenuEntry {
  id: string
  /** Le kanji ou groupe de kanji tel qu'il apparaît sur un menu */
  jp: string
  kana: string
  romaji: string
  fr: string
  /** Catégorie d'affichage dans le module Menus */
  group: 'viande' | 'mer' | 'base' | 'legume' | 'cuisson' | 'plat' | 'boisson' | 'service'
  examples?: { jp: string; kana: string; fr: string }[]
  note?: string
}

export interface DialogueLine {
  who: 'toi' | 'eux'
  jp: string
  kana: string
  romaji: string
  fr: string
  note?: string
}

export interface Dialogue {
  id: string
  title: string
  situation: string
  theme: Theme
  priority: Priority
  lines: DialogueLine[]
  /** Phrases clés à retenir de ce dialogue (deviennent des cartes) */
  keyPhrases?: string[]
}

export interface GrammarPoint {
  id: string
  order: number
  title: string
  /** Résumé en une ligne, affiché dans la liste */
  summary: string
  /** Explication en paragraphes */
  body: string[]
  examples: { jp: string; kana: string; fr: string }[]
  pitfall?: string
}

export interface PlanWeek {
  week: number
  /** Lundi de la semaine, ISO */
  start: string
  title: string
  focus: string
  targets: string[]
  grammar?: string[]
  /**
   * Thèmes de vocabulaire ouverts à partir de cette semaine. Cumulatif :
   * la file de révision pioche dans l'union des thèmes des semaines écoulées.
   * Une semaine sans `themes` est une semaine de consolidation.
   */
  themes?: Theme[]
  /** Dialogues dont les phrases clés entrent dans la file cette semaine. */
  dialogues?: string[]
}
