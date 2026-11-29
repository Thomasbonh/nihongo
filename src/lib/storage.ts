import type { DeckId } from '../data/cards'
import { type CardState, todayISO } from './srs'

const KEY = 'nihongo_state_v1'
/** Copie de la veille, conservée pour rattraper une réinitialisation accidentelle. */
const BACKUP_KEY = 'nihongo_backup_v1'

export interface Settings {
  showRomaji: boolean
  ttsEnabled: boolean
  /** Nouvelles cartes par jour, réglable paquet par paquet. */
  newPerDay: Record<DeckId, number>
  /** Plafond de révisions par jour, pour éviter les sessions décourageantes. */
  dailyMax: number
  /**
   * Si vrai, les nouvelles cartes sont limitées aux thèmes ouverts par la semaine
   * du plan en cours. Si faux, tout le stock est disponible immédiatement.
   */
  followPlan: boolean
}

export interface AppState {
  cards: Record<string, CardState>
  settings: Settings
  /** date ISO -> nombre de révisions faites ce jour-là */
  history: Record<string, number>
  /** date ISO -> nouvelles cartes introduites ce jour-là, par paquet */
  introduced: Record<string, Partial<Record<DeckId, number>>>
  streak: { current: number; longest: number; last: string | null }
  /** Dialogues marqués comme travaillés */
  doneDialogues: string[]
  /** Points de grammaire marqués comme lus */
  doneGrammar: string[]
  /** Semaines du plan cochées */
  doneWeeks: number[]
  /**
   * Temps moyen par carte, en millisecondes (moyenne glissante).
   * Sert à annoncer une durée honnête avant de commencer — « 11 cartes » ne dit
   * pas si c'est deux minutes ou vingt, et une tâche sans horizon se remet à demain.
   */
  pace: number | null
  /**
   * Leçons de kanji N5 activées : leurs caractères entrent alors dans les révisions.
   * C'est un choix explicite, pour ne pas déverser 104 kanji d'un coup.
   */
  n5Lessons: string[]
  /** Points de grammaire N5 marqués comme étudiés */
  doneN5Points: string[]
  /** Date du dernier export JSON, pour rappeler d'en refaire un. */
  lastExport: string | null
}

export interface Backup {
  savedAt: string
  cardCount: number
  state: AppState
}

export const DEFAULT_SETTINGS: Settings = {
  showRomaji: false,
  ttsEnabled: true,
  newPerDay: { voyage: 12, n5: 6, ecoute: 4 },
  dailyMax: 120,
  followPlan: true,
}

export function emptyState(): AppState {
  return {
    cards: {},
    settings: { ...DEFAULT_SETTINGS },
    history: {},
    introduced: {},
    streak: { current: 0, longest: 0, last: null },
    doneDialogues: [],
    doneGrammar: [],
    doneWeeks: [],
    pace: null,
    n5Lessons: [],
    doneN5Points: [],
    lastExport: null,
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyState()
    const parsed = JSON.parse(raw) as Partial<AppState> & {
      settings?: Partial<Settings> & { dailyNew?: number }
      introduced?: Record<string, number | Partial<Record<DeckId, number>>>
    }
    const base = emptyState()

    // Migration : avant l'introduction des paquets, le quota était un simple
    // nombre et les compteurs journaliers n'étaient pas ventilés.
    const legacyDailyNew = parsed.settings?.dailyNew
    const settings: Settings = {
      ...base.settings,
      ...(parsed.settings ?? {}),
      // Trois couches, de la moins à la plus prioritaire : les défauts (pour que
      // tout paquet ajouté après une sauvegarde ait un quota valide), l'ancien
      // réglage unique s'il existait, puis les quotas explicites de l'utilisateur.
      newPerDay: {
        ...base.settings.newPerDay,
        ...(typeof legacyDailyNew === 'number' ? { voyage: legacyDailyNew } : {}),
        ...(parsed.settings?.newPerDay ?? {}),
      },
    }
    const introduced: AppState['introduced'] = {}
    for (const [date, value] of Object.entries(parsed.introduced ?? {})) {
      introduced[date] = typeof value === 'number' ? { voyage: value } : value
    }

    return {
      ...base,
      ...parsed,
      settings,
      cards: parsed.cards ?? {},
      history: parsed.history ?? {},
      introduced,
      streak: { ...base.streak, ...(parsed.streak ?? {}) },
      doneDialogues: parsed.doneDialogues ?? [],
      doneGrammar: parsed.doneGrammar ?? [],
      doneWeeks: parsed.doneWeeks ?? [],
      pace: parsed.pace ?? null,
      n5Lessons: parsed.n5Lessons ?? [],
      doneN5Points: parsed.doneN5Points ?? [],
      lastExport: parsed.lastExport ?? null,
    }
  } catch {
    return emptyState()
  }
}

export function saveState(state: AppState): void {
  try {
    // Avant d'écraser, on archive l'état précédent une fois par jour. Ça ne
    // protège pas d'un vidage des données du site, mais ça rattrape une
    // réinitialisation malencontreuse — le seul accident vraiment fréquent.
    rotateBackup()
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Quota dépassé ou stockage désactivé : on continue en mémoire.
  }
}

/** Évite de relire et reparser l'archive à chaque notation de carte. */
let rotatedFor: string | null = null

function rotateBackup(): void {
  try {
    const today = todayISO()
    if (rotatedFor === today) return
    const current = localStorage.getItem(KEY)
    if (!current) return
    const existing = localStorage.getItem(BACKUP_KEY)
    if (existing) {
      const parsed = JSON.parse(existing) as Backup
      // Une seule archive par jour : sinon la sauvegarde suit l'état courant
      // et ne sert plus à rien.
      if (parsed.savedAt === today) {
        rotatedFor = today
        return
      }
    }
    const state = JSON.parse(current) as AppState
    const backup: Backup = {
      savedAt: todayISO(),
      cardCount: Object.keys(state.cards ?? {}).length,
      state,
    }
    localStorage.setItem(BACKUP_KEY, JSON.stringify(backup))
    rotatedFor = backup.savedAt
  } catch {
    // Une archive ratée ne doit jamais empêcher la sauvegarde principale.
  }
}

/** Archive disponible, si elle contient plus de cartes que rien. */
export function readBackup(): Backup | null {
  try {
    const raw = localStorage.getItem(BACKUP_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Backup
    return parsed.cardCount > 0 ? parsed : null
  } catch {
    return null
  }
}

/** Met à jour la série de jours consécutifs. Appelé après chaque révision. */
export function bumpStreak(streak: AppState['streak'], today = todayISO()): AppState['streak'] {
  if (streak.last === today) return streak
  const yesterday = (() => {
    const d = new Date(`${today}T00:00:00`)
    d.setDate(d.getDate() - 1)
    return todayISO(d)
  })()
  const current = streak.last === yesterday ? streak.current + 1 : 1
  return { current, longest: Math.max(streak.longest, current), last: today }
}

/** Bornes larges : on lisse les aléas, on ne modélise pas finement. */
const PACE_MIN_MS = 1500
const PACE_MAX_MS = 20000
/** Allure supposée avant toute mesure, volontairement prudente. */
const PACE_DEFAULT_MS = 6000

/**
 * Moyenne glissante du temps par carte. Pondération douce pour que quelques
 * cartes anormalement lentes (une interruption) ne faussent pas l'estimation.
 */
export function updatePace(current: number | null, elapsedMs: number): number {
  const sample = Math.min(PACE_MAX_MS, Math.max(PACE_MIN_MS, elapsedMs))
  return current === null ? sample : Math.round(current * 0.8 + sample * 0.2)
}

/**
 * Durée annoncée pour un nombre de cartes. Arrondie à la minute : afficher
 * « 2 min 40 » serait une fausse précision, et l'intérêt est de montrer que
 * l'effort demandé est petit.
 */
export function estimateMinutes(cards: number, pace: number | null): number | null {
  if (cards <= 0) return null
  return Math.max(1, Math.round((cards * (pace ?? PACE_DEFAULT_MS)) / 60000))
}
