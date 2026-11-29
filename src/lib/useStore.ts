import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ALL_CARDS,
  CARDS_BY_ID,
  DECKS,
  type Card,
  type DeckId,
  deckOf,
  defaultOrder,
} from '../data/cards'
import { currentWeek, unlockedUpTo } from '../data/plan'
import {
  TRUST_THRESHOLD_MS,
  type CardState,
  type Grade,
  daysBetween,
  newCardState,
  review,
  todayISO,
} from './srs'
import {
  type AppState,
  type Backup,
  type Settings,
  bumpStreak,
  estimateMinutes,
  loadState,
  readBackup,
  saveState,
  updatePace,
} from './storage'

export interface DeckState {
  id: DeckId
  label: string
  jp: string
  blurb: string
  /** Cartes à revoir aujourd'hui (déjà vues, échéance atteinte). */
  due: Card[]
  /** Nouvelles cartes disponibles, dans l'ordre pédagogique. */
  fresh: Card[]
  /** File de la séance : dues puis nouvelles, dans la limite des quotas. */
  queue: Card[]
  /** Total de cartes existantes dans le paquet, activation comprise. */
  total: number
  /** Cartes déjà vues au moins une fois. */
  seen: number
  /** Cartes tenues au moins trois semaines. */
  mature: number
  newToday: number
  newQuota: number
}

export interface Store {
  state: AppState
  today: string
  decks: DeckState[]
  deck: (id: DeckId) => DeckState
  /** Semaine du plan en cours, et ce qu'elle a débloqué. */
  plan: { week: number; title: string; gated: boolean; poolExhausted: boolean }
  stats: {
    known: number
    learning: number
    mature: number
    total: number
    reviewedToday: number
    introducedToday: number
  }
  /** `elapsedMs` = temps écoulé depuis l'affichage de la carte, tout compris. */
  grade: (cardId: string, g: Grade, elapsedMs?: number) => void
  /**
   * Annule la dernière note. Renvoie le paquet concerné, pour y ramener
   * l'utilisateur : annuler doit faire réapparaître la carte, pas la cacher
   * dans un paquet qu'on ne regarde pas.
   */
  undo: () => DeckId | null
  canUndo: boolean
  /** Durée estimée pour un nombre de cartes, d'après l'allure observée. */
  minutesFor: (cards: number) => number | null
  setSettings: (patch: Partial<Settings>) => void
  toggleDialogue: (id: string) => void
  toggleGrammar: (id: string) => void
  toggleWeek: (n: number) => void
  /** Active ou retire une leçon de kanji N5 de la file de révision. */
  toggleN5Lesson: (id: string) => void
  toggleN5Point: (id: string) => void
  reset: () => void
  /** Fusionne une progression exportée depuis un autre appareil. */
  importState: (json: string) => { ok: boolean; message: string }
  /** Télécharge la progression et note la date, pour espacer les rappels. */
  exportState: () => void
  /** Archive de la veille, si elle existe. */
  backup: Backup | null
  restoreBackup: () => { ok: boolean; message: string }
  /** Jours écoulés depuis le dernier export, null si jamais exporté. */
  daysSinceExport: number | null
}

/** Ce qu'il faut mémoriser pour défaire proprement une notation. */
interface UndoEntry {
  cardId: string
  /** État de la carte avant la note ; null si elle était neuve. */
  previous: CardState | null
  deckId: DeckId
  date: string
}

export function useStore(): Store {
  const [state, setState] = useState<AppState>(() => loadState())
  const today = todayISO()
  // Pile volatile : annuler après un rechargement n'aurait aucun sens.
  const undoStack = useRef<UndoEntry[]>([])
  const [canUndo, setCanUndo] = useState(false)

  useEffect(() => {
    saveState(state)
  }, [state])

  const week = currentWeek(today)

  const { dueByDeck, freshByDeck, poolExhausted } = useMemo(() => {
    const dueList: Card[] = []
    const freshList: Card[] = []
    for (const card of ALL_CARDS) {
      const cs = state.cards[card.id]
      if (!cs) freshList.push(card)
      else if (cs.due <= today) dueList.push(card)
    }
    // Les plus en retard d'abord, pour éviter qu'une carte traîne indéfiniment.
    dueList.sort((a, b) => {
      const da = state.cards[a.id]!.due
      const db = state.cards[b.id]!.due
      return da.localeCompare(db) || a.priority - b.priority
    })

    // Les kanji N5 sont toujours filtrés par leçon activée, indépendamment du plan :
    // c'est une piste parallèle qu'on ouvre leçon par leçon, jamais d'un bloc.
    const ordered = defaultOrder(freshList).filter(
      (c) => !c.lessonId || state.n5Lessons.includes(c.lessonId),
    )

    // Le plan pilote l'introduction du reste : on ne propose que les thèmes et
    // dialogues déjà ouverts par les semaines écoulées. Sans ce filtre, tout le
    // vocabulaire essentiel sortirait en dix-huit jours et le plan serait décoratif.
    const gate = (cards: Card[]) => {
      if (!state.settings.followPlan) return { list: cards, exhausted: false }
      const { themes, dialogues } = unlockedUpTo(week.week)
      const gated = cards.filter((c) => {
        if (c.lessonId) return true // déjà filtré par leçon activée
        if (c.dialogueId) return dialogues.has(c.dialogueId)
        return themes.has(c.theme)
      })
      // Filet de sécurité : si la réserve ouverte est vide (avance sur le plan),
      // on rouvre tout plutôt que de laisser l'utilisateur sans rien à apprendre.
      if (gated.length === 0) return { list: cards, exhausted: cards.length > 0 }
      return { list: gated, exhausted: false }
    }

    const byDeck = (cards: Card[]): Record<DeckId, Card[]> => {
      const out: Record<DeckId, Card[]> = Object.fromEntries(
        DECKS.map((d) => [d.id, [] as Card[]]),
      ) as Record<DeckId, Card[]>
      // Ainsi tout paquet ajouté à DECKS est pris en compte sans retoucher ici.
      for (const c of cards) out[deckOf(c)].push(c)
      return out
    }

    const gatedFresh = gate(ordered)
    return {
      dueByDeck: byDeck(dueList),
      freshByDeck: byDeck(gatedFresh.list),
      poolExhausted: gatedFresh.exhausted,
    }
  }, [state.cards, state.settings.followPlan, state.n5Lessons, today, week.week])

  const reviewedToday = state.history[today] ?? 0

  const decks = useMemo<DeckState[]>(() => {
    // Le plafond de révisions est global : il protège la séance entière,
    // pas chaque paquet séparément.
    const room = Math.max(0, state.settings.dailyMax - reviewedToday)

    return DECKS.map((meta) => {
      const due = dueByDeck[meta.id]
      const fresh = freshByDeck[meta.id]
      const newToday = state.introduced[today]?.[meta.id] ?? 0
      const newQuota = state.settings.newPerDay[meta.id]
      const remainingNew = Math.max(0, newQuota - newToday)

      const dueSlice = due.slice(0, room)
      const newSlice = fresh.slice(0, Math.min(remainingNew, Math.max(0, room - dueSlice.length)))
      // On intercale les nouvelles toutes les 4 révisions : moins monotone, meilleur ancrage.
      const queue: Card[] = []
      let ni = 0
      for (let i = 0; i < dueSlice.length; i++) {
        queue.push(dueSlice[i])
        if ((i + 1) % 4 === 0 && ni < newSlice.length) queue.push(newSlice[ni++])
      }
      while (ni < newSlice.length) queue.push(newSlice[ni++])

      // Le total ne compte que les cartes réellement atteignables : inclure les
      // kanji de leçons non activées afficherait « 0 / 217 » et une progression
      // faussement écrasée.
      const all = ALL_CARDS.filter(
        (c) => deckOf(c) === meta.id && (!c.lessonId || state.n5Lessons.includes(c.lessonId)),
      )
      let seen = 0
      let mature = 0
      for (const c of all) {
        const cs = state.cards[c.id]
        if (!cs) continue
        seen++
        if (cs.interval >= 21) mature++
      }

      return {
        ...meta,
        due,
        fresh,
        queue,
        total: all.length,
        seen,
        mature,
        newToday,
        newQuota,
      }
    })
  }, [
    dueByDeck,
    freshByDeck,
    state.cards,
    state.introduced,
    state.settings,
    state.n5Lessons,
    today,
    reviewedToday,
  ])

  const deck = useCallback(
    (id: DeckId) => decks.find((d) => d.id === id) ?? decks[0],
    [decks],
  )

  const stats = useMemo(() => {
    let learning = 0
    let known = 0
    let mature = 0
    for (const cs of Object.values(state.cards)) {
      if (cs.interval === 0) learning++
      else if (cs.interval < 21) known++
      else mature++
    }
    return {
      learning,
      known,
      mature,
      total: ALL_CARDS.length,
      reviewedToday,
      introducedToday: Object.values(state.introduced[today] ?? {}).reduce((a, b) => a + b, 0),
    }
  }, [state.cards, state.introduced, today, reviewedToday])

  const grade = useCallback(
    (cardId: string, g: Grade, elapsedMs?: number) => {
      // Une note donnée en moins de ~1,2 s ne peut pas reposer sur un vrai
      // rappel : elle est enregistrée, mais ne fait pas grimper l'échéance.
      const trusted = elapsedMs === undefined || elapsedMs >= TRUST_THRESHOLD_MS
      // Le compteur de nouvelles cartes est ventilé par paquet : chacun a son quota.
      const card = CARDS_BY_ID.get(cardId)
      const deckId = card ? deckOf(card) : 'voyage'

      // Empilé HORS de l'updater : React invoque les updaters deux fois en mode
      // strict, et un effet de bord à l'intérieur dupliquerait chaque entrée.
      undoStack.current.push({
        cardId,
        previous: state.cards[cardId] ?? null,
        deckId,
        date: today,
      })
      if (undoStack.current.length > 20) undoStack.current.shift()
      setCanUndo(true)

      setState((prev) => {
        const existing: CardState | undefined = prev.cards[cardId]
        const isNew = !existing
        const base = existing ?? newCardState()
        const next = review(base, g, today, { trusted })
        const dayCounts = prev.introduced[today] ?? {}
        return {
          ...prev,
          cards: { ...prev.cards, [cardId]: next },
          history: { ...prev.history, [today]: (prev.history[today] ?? 0) + 1 },
          introduced: isNew
            ? {
                ...prev.introduced,
                [today]: { ...dayCounts, [deckId]: (dayCounts[deckId] ?? 0) + 1 },
              }
            : prev.introduced,
          streak: bumpStreak(prev.streak, today),
          pace: elapsedMs === undefined ? prev.pace : updatePace(prev.pace, elapsedMs),
        }
      })
    },
    [state.cards, today],
  )

  const undo = useCallback((): DeckId | null => {
    const entry = undoStack.current.pop()
    setCanUndo(undoStack.current.length > 0)
    if (!entry) return null
    setState((prev) => {
      const cards = { ...prev.cards }
      // Une carte qui était neuve doit redevenir neuve, pas repartir d'un état vide.
      if (entry.previous) cards[entry.cardId] = entry.previous
      else delete cards[entry.cardId]

      const history = { ...prev.history }
      const count = (history[entry.date] ?? 0) - 1
      if (count > 0) history[entry.date] = count
      else delete history[entry.date]

      const introduced = { ...prev.introduced }
      if (!entry.previous) {
        const day = { ...(introduced[entry.date] ?? {}) }
        const n = (day[entry.deckId] ?? 0) - 1
        if (n > 0) day[entry.deckId] = n
        else delete day[entry.deckId]
        if (Object.keys(day).length > 0) introduced[entry.date] = day
        else delete introduced[entry.date]
      }
      // La série et l'allure ne sont pas défaites : ce sont des indicateurs de
      // comportement, pas des données de planification. Les rétablir exactement
      // demanderait un historique complet pour un gain nul.
      return { ...prev, cards, history, introduced }
    })
    return entry.deckId
  }, [])

  const minutesFor = useCallback(
    (cards: number) => estimateMinutes(cards, state.pace),
    [state.pace],
  )

  const setSettings = useCallback((patch: Partial<Settings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
  }, [])

  const toggleIn =
    (key: 'doneDialogues' | 'doneGrammar' | 'n5Lessons' | 'doneN5Points') => (id: string) =>
    setState((prev) => {
      const list = prev[key]
      return {
        ...prev,
        [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
      }
    })

  const toggleDialogue = useCallback(toggleIn('doneDialogues'), [])
  const toggleGrammar = useCallback(toggleIn('doneGrammar'), [])
  const toggleN5Lesson = useCallback(toggleIn('n5Lessons'), [])
  const toggleN5Point = useCallback(toggleIn('doneN5Points'), [])

  const toggleWeek = useCallback((n: number) => {
    setState((prev) => ({
      ...prev,
      doneWeeks: prev.doneWeeks.includes(n)
        ? prev.doneWeeks.filter((x) => x !== n)
        : [...prev.doneWeeks, n],
    }))
  }, [])

  const reset = useCallback(() => {
    if (!confirm('Effacer toute ta progression ? Cette action est irréversible.')) return
    localStorage.removeItem('nihongo_state_v1')
    setState(loadState())
  }, [])

  const importState = useCallback((json: string) => {
    let incoming: AppState
    try {
      incoming = JSON.parse(json) as AppState
    } catch {
      return { ok: false, message: 'Fichier illisible : ce n\'est pas du JSON valide.' }
    }
    if (!incoming || typeof incoming !== 'object' || typeof incoming.cards !== 'object') {
      return { ok: false, message: 'Ce fichier ne ressemble pas à un export de Nihongo.' }
    }

    let merged = 0
    setState((prev) => {
      const cards = { ...prev.cards }
      for (const [id, cs] of Object.entries(incoming.cards)) {
        if (!cs || typeof cs.due !== 'string') continue
        const mine = cards[id]
        // En cas de conflit on garde la carte la plus avancée (intervalle le plus long) :
        // fusionner deux appareils ne doit jamais faire régresser une carte déjà acquise.
        if (!mine || (cs.interval ?? 0) > mine.interval) {
          cards[id] = cs
          merged++
        }
      }
      return {
        ...prev,
        cards,
        history: { ...incoming.history, ...prev.history },
        introduced: { ...incoming.introduced, ...prev.introduced },
        streak:
          (incoming.streak?.longest ?? 0) > prev.streak.longest ? incoming.streak : prev.streak,
        doneDialogues: [...new Set([...prev.doneDialogues, ...(incoming.doneDialogues ?? [])])],
        doneGrammar: [...new Set([...prev.doneGrammar, ...(incoming.doneGrammar ?? [])])],
        doneWeeks: [...new Set([...prev.doneWeeks, ...(incoming.doneWeeks ?? [])])],
      }
    })
    return {
      ok: true,
      message: `Progression fusionnée : ${merged} carte${merged === 1 ? '' : 's'} mise${merged === 1 ? '' : 's'} à jour.`,
    }
  }, [])

  const exportState = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `nihongo-progression-${today}.json`
    a.click()
    URL.revokeObjectURL(url)
    setState((prev) => ({ ...prev, lastExport: today }))
  }, [state, today])

  const backup = useMemo(
    () => readBackup(),
    // Recalculé à chaque changement de cartes : l'archive tourne dans saveState.
    [state.cards],
  )

  const restoreBackup = useCallback(() => {
    const b = readBackup()
    if (!b) return { ok: false, message: 'Aucune archive disponible.' }
    const current = Object.keys(state.cards).length
    if (
      !confirm(
        `Restaurer l'archive du ${b.savedAt} (${b.cardCount} cartes) ?\n` +
          `Ton état actuel (${current} cartes) sera remplacé.`,
      )
    ) {
      return { ok: false, message: 'Restauration annulée.' }
    }
    setState(b.state)
    return { ok: true, message: `Archive du ${b.savedAt} restaurée (${b.cardCount} cartes).` }
  }, [state.cards])

  const daysSinceExport = state.lastExport ? daysBetween(state.lastExport, today) : null

  return {
    state,
    today,
    decks,
    deck,
    exportState,
    backup,
    restoreBackup,
    daysSinceExport,
    plan: {
      week: week.week,
      title: week.title,
      gated: state.settings.followPlan,
      poolExhausted,
    },
    stats,
    grade,
    undo,
    canUndo,
    minutesFor,
    setSettings,
    toggleDialogue,
    toggleGrammar,
    toggleWeek,
    toggleN5Lesson,
    toggleN5Point,
    reset,
    importState,
  }
}
