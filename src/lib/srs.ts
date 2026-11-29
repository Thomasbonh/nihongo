/**
 * Répétition espacée, variante allégée de SM-2.
 * Quatre notes seulement, intervalles en jours, tout en local.
 */

export type Grade = 'encore' | 'difficile' | 'bien' | 'facile'

export interface CardState {
  /** Facilité : plus c'est haut, plus les intervalles s'allongent vite. */
  ease: number
  /** Intervalle courant en jours. 0 = pas encore sorti de l'apprentissage. */
  interval: number
  /** Date d'échéance, format YYYY-MM-DD. */
  due: string
  reps: number
  lapses: number
  /** Nombre de bonnes réponses consécutives pendant la phase d'apprentissage. */
  step: number
}

export const GRADES: { key: Grade; label: string; hint: string; tone: string }[] = [
  { key: 'encore', label: 'Encore', hint: 'aucune idée', tone: 'again' },
  { key: 'difficile', label: 'Difficile', hint: 'retrouvé avec peine', tone: 'hard' },
  { key: 'bien', label: 'Bien', hint: 'su correctement', tone: 'good' },
  { key: 'facile', label: 'Facile', hint: 'immédiat', tone: 'easy' },
]

const MIN_EASE = 1.3
const MAX_EASE = 2.8
/** Paliers d'apprentissage, en jours, avant de passer en révision espacée. */
const LEARNING_STEPS = [0, 1, 3]

/**
 * En dessous de ce temps de réponse, on ne peut pas avoir lu la question,
 * cherché la réponse, révélé, lu le dos et jugé. La note reste enregistrée,
 * mais elle ne vaut pas une promotion : c'est ce qui protège la mémorisation
 * des séances expédiées.
 */
export const TRUST_THRESHOLD_MS = 1200

/**
 * Croissance appliquée à une bonne note non fiable. Volontairement > 1 : une
 * carte réellement sue instantanément continue de mûrir, simplement plus
 * lentement. Le coût d'une erreur de jugement reste donc faible dans les deux
 * sens, ce qui permet un seuil unique et aucun réglage à toucher.
 */
const UNTRUSTED_GROWTH = 1.3

/** Au-delà de tant d'oublis, une carte cesse de revenir tous les jours. */
export const LEECH_LAPSES = 8
/** Plancher d'intervalle appliqué à ces cartes, pour qu'elles n'écrasent plus la file. */
const LEECH_FLOOR_DAYS = 4

export interface ReviewOptions {
  /**
   * false quand la réponse est arrivée trop vite pour être crédible.
   * Ne durcit jamais la note : empêche seulement les grandes promotions.
   */
  trusted?: boolean
}

export function todayISO(d: Date = new Date()): string {
  const tz = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - tz).toISOString().slice(0, 10)
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00`)
  d.setDate(d.getDate() + days)
  return todayISO(d)
}

export function daysBetween(from: string, to: string): number {
  const a = new Date(`${from}T00:00:00`).getTime()
  const b = new Date(`${to}T00:00:00`).getTime()
  return Math.round((b - a) / 86400000)
}

export function newCardState(): CardState {
  return { ease: 2.3, interval: 0, due: todayISO(), reps: 0, lapses: 0, step: 0 }
}

/** Applique une note et renvoie le nouvel état. Pur, testable. */
export function review(
  state: CardState,
  grade: Grade,
  today = todayISO(),
  opts: ReviewOptions = {},
): CardState {
  const trusted = opts.trusted !== false
  const next: CardState = { ...state, reps: state.reps + 1 }
  // Les mauvaises notes rapides sont crédibles : savoir immédiatement qu'on ne
  // sait pas est une information valide. Seules les promotions sont bridées.
  const promoting = grade === 'bien' || grade === 'facile'
  const capped = !trusted && promoting

  // Phase d'apprentissage : on progresse dans les paliers, une erreur ramène au début.
  if (state.interval === 0 || state.step < LEARNING_STEPS.length) {
    if (grade === 'encore') {
      next.step = 0
      next.lapses = state.lapses + 1
      next.interval = 0
      next.due = today
      next.ease = clamp(state.ease - 0.2)
      return next
    }
    // Une note expédiée ne fait pas sauter les paliers : un « Facile » tapé en
    // 200 ms avance d'un cran, il ne diplôme pas la carte.
    const step = grade === 'facile' && !capped ? LEARNING_STEPS.length : state.step + 1
    if (step >= LEARNING_STEPS.length) {
      // Sortie d'apprentissage : premier vrai intervalle.
      next.step = LEARNING_STEPS.length
      next.interval = grade === 'facile' && !capped ? 5 : 3
      next.due = addDays(today, next.interval)
      return next
    }
    next.step = step
    next.interval = 0
    next.due = addDays(today, LEARNING_STEPS[step])
    return next
  }

  // Phase de révision espacée.
  switch (grade) {
    case 'encore':
      next.lapses = state.lapses + 1
      next.ease = clamp(state.ease - 0.2)
      next.step = 0
      next.interval = 0
      next.due = today
      break
    case 'difficile':
      next.ease = clamp(state.ease - 0.15)
      next.interval = Math.max(1, Math.round(state.interval * 1.2))
      break
    case 'bien':
      next.interval = Math.max(
        1,
        Math.round(state.interval * (capped ? UNTRUSTED_GROWTH : state.ease)),
      )
      break
    case 'facile':
      // La facilité ne monte que sur une note crédible : sinon une séance
      // expédiée gonflerait durablement tous les intervalles suivants.
      if (!capped) next.ease = clamp(state.ease + 0.15)
      next.interval = Math.max(
        1,
        Math.round(state.interval * (capped ? UNTRUSTED_GROWTH : state.ease * 1.3)),
      )
      break
  }

  // Une carte oubliée trop souvent cesse de revenir quotidiennement : elle
  // monopoliserait la séance sans profit. Elle reste signalée dans l'interface.
  if (grade !== 'encore' && next.lapses >= LEECH_LAPSES) {
    next.interval = Math.max(next.interval, LEECH_FLOOR_DAYS)
  }

  if (grade !== 'encore') next.due = addDays(today, next.interval)
  return next
}

export function isLeech(state: CardState | undefined): boolean {
  return !!state && state.lapses >= LEECH_LAPSES
}

function clamp(ease: number): number {
  return Math.min(MAX_EASE, Math.max(MIN_EASE, Number(ease.toFixed(2))))
}

export function isDue(state: CardState, today = todayISO()): boolean {
  return state.due <= today
}

/** Résumé lisible du prochain passage, pour afficher sous les boutons de note. */
export function previewInterval(state: CardState, grade: Grade, today = todayISO()): string {
  const next = review(state, grade, today)
  const d = daysBetween(today, next.due)
  if (d <= 0) return 'tout de suite'
  if (d === 1) return 'demain'
  if (d < 30) return `dans ${d} j`
  const months = Math.round(d / 30)
  return `dans ${months} mois`
}

export type Maturity = 'nouvelle' | 'apprentissage' | 'jeune' | 'mûre'

export function maturity(state: CardState | undefined): Maturity {
  if (!state || state.reps === 0) return 'nouvelle'
  if (state.interval === 0) return 'apprentissage'
  if (state.interval < 21) return 'jeune'
  return 'mûre'
}
