import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { DECKS, KIND_LABEL, type Card, type DeckId } from '../data/cards'
import {
  GRADES,
  TRUST_THRESHOLD_MS,
  type Grade,
  isLeech,
  newCardState,
  previewInterval,
} from '../lib/srs'
import { speak } from '../lib/speech'
import { KanjiGloss } from '../components/KanjiGloss'
import { KanjiCardBack } from '../components/KanjiCardBack'
import type { Store } from '../lib/useStore'

interface Props {
  store: Store
  deckId: DeckId
  onPickDeck: (id: DeckId) => void
  onDone: () => void
}

export function Review({ store, deckId, onPickDeck, onDone }: Props) {
  const { state, grade, today } = store
  const deck = store.deck(deckId)
  const queue = deck.queue
  const [revealed, setRevealed] = useState(false)
  // La file est recalculée à chaque notation ; on avance donc toujours sur la première carte.
  const card: Card | undefined = queue[0]
  const [sessionCount, setSessionCount] = useState(0)
  const [rushedCount, setRushedCount] = useState(0)
  const ttsOn = state.settings.ttsEnabled

  // Horloge de la carte courante : sert à juger si la note est crédible.
  const shownAt = useRef<number>(Date.now())
  useEffect(() => {
    shownAt.current = Date.now()
  }, [card?.id])

  // Changer de paquet remet la carte à l'état caché.
  useEffect(() => {
    setRevealed(false)
  }, [deckId])

  /**
   * Une séance est un flux continu, pas trois corvées à choisir. Quand un paquet
   * se vide, on passe au suivant tout seul : chaque décision demandée avant de
   * pouvoir apprendre est une occasion de refermer l'app.
   */
  useEffect(() => {
    if (deck.queue.length > 0) return
    const next = store.decks.find((d) => d.id !== deckId && d.queue.length > 0)
    if (next) onPickDeck(next.id)
  }, [deck.queue.length, deckId, store.decks, onPickDeck])

  // Nombre total de cartes de la séance, pour une barre de progression qui ne
  // recule pas : la file diminue, le total reste celui du départ.
  const sessionTotal = useRef(0)
  const remaining = store.decks.reduce((n, d) => n + d.queue.length, 0)
  if (remaining > sessionTotal.current) sessionTotal.current = remaining
  const doneInSession = Math.max(0, sessionTotal.current - remaining)
  const minutesLeft = store.minutesFor(remaining)

  const cardState = useMemo(
    () => (card ? state.cards[card.id] ?? newCardState() : newCardState()),
    [card, state.cards],
  )

  const isNew = card ? !state.cards[card.id] : false

  // Prononce automatiquement le japonais dès qu'il est audible sans tricher :
  // sur une carte à trou, l'entendre en entier donnerait la réponse.
  useEffect(() => {
    if (!card || !ttsOn) return
    const speakUpFront =
      card.kind === 'reconnaissance' || card.kind === 'menu' || card.kind === 'ecoute'
    if (speakUpFront || revealed) speak(card.speak)
  }, [card, revealed, ttsOn])

  const answer = useCallback(
    (g: Grade) => {
      if (!card) return
      // Sinon un bouton de note resté focalisé se réactiverait à la prochaine barre d'espace.
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
      const elapsed = Date.now() - shownAt.current
      if (elapsed < TRUST_THRESHOLD_MS && (g === 'bien' || g === 'facile')) {
        setRushedCount((n) => n + 1)
      }
      grade(card.id, g, elapsed)
      setRevealed(false)
      setSessionCount((n) => n + 1)
    },
    [card, grade],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      // Selon le navigateur, la barre d'espace arrive en `code` ou en `key`.
      const isSpace = e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar'
      if (!revealed && (isSpace || e.key === 'Enter')) {
        e.preventDefault()
        setRevealed(true)
        return
      }
      if (revealed) {
        const idx = ['1', '2', '3', '4'].indexOf(e.key)
        if (idx >= 0) {
          e.preventDefault()
          answer(GRADES[idx].key)
        }
        if (isSpace) {
          e.preventDefault()
          answer('bien')
        }
      }
      if (e.key === 'r' && card) speak(card.speak)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [revealed, answer, card])

  /** Annuler doit ramener sur la carte concernée, même si elle est d'un autre paquet. */
  const undoAndReturn = useCallback(() => {
    const from = store.undo()
    if (from && from !== deckId) onPickDeck(from)
    setRevealed(false)
  }, [store, deckId, onPickDeck])

  const deckSwitch = (
    <div className="deck-switch">
      {DECKS.map((d) => {
        const s = store.deck(d.id)
        return (
          <button
            key={d.id}
            className="chip"
            aria-pressed={d.id === deckId}
            onClick={() => onPickDeck(d.id)}
          >
            {d.label}
            {s.queue.length > 0 && <span className="chip-count">{s.queue.length}</span>}
          </button>
        )
      })}
    </div>
  )

  if (!card) {
    // L'enchaînement des paquets est automatique : arriver ici signifie que tout
    // est à jour, sauf si le paquet courant est simplement vide de contenu.
    return (
      <div className="review-shell">
        {deckSwitch}
        <div className="empty">
          <div className="big">お疲れさま</div>
          <p style={{ marginBottom: 6 }}>
            {sessionCount > 0
              ? `Séance terminée — ${sessionCount} carte${sessionCount === 1 ? '' : 's'} révisée${sessionCount === 1 ? '' : 's'}.`
              : `Rien à réviser dans « ${deck.label} » aujourd'hui.`}
          </p>
          {store.canUndo && (
            <button className="btn sm" style={{ marginBottom: 14 }} onClick={undoAndReturn}>
              ↩ Annuler la dernière note
            </button>
          )}
          {rushedCount > 0 && (
            <p className="rushed-note">
              {rushedCount} carte{rushedCount === 1 ? '' : 's'} notée{rushedCount === 1 ? '' : 's'} en moins
              d'une seconde et demie : leur échéance n'a été repoussée que légèrement, pour qu'elles
              reviennent te chercher. Aucun réglage à toucher — c'est automatique.
            </p>
          )}
          {deck.id === 'n5' && deck.total === 0 && (
            <p className="faint" style={{ fontSize: 13, maxWidth: '46ch', margin: '0 auto 18px' }}>
              Ce paquet est vide : les kanji n'y entrent que quand tu actives une leçon depuis l'onglet
              Apprendre → Parcours N5.
            </p>
          )}
          <p className="faint" style={{ fontSize: 13, maxWidth: '44ch', margin: '0 auto 18px' }}>
            Reviens demain : les intervalles sont calculés pour que tu revoies chaque carte juste avant de
            l'oublier. Réviser en avance n'apporte rien.
          </p>
          <button className="btn" onClick={onDone}>
            Retour au tableau de bord
          </button>
        </div>
      </div>
    )
  }

  const frontIsJapanese = card.kind === 'reconnaissance' || card.kind === 'menu' || card.kind === 'kanji'

  return (
    <div className="review-shell">
      {deckSwitch}
      {/* Une tâche sans horizon se remet à demain : on montre où on en est
          et combien de temps il reste, plutôt qu'un simple décompte. */}
      <div className="session-bar" aria-hidden="true">
        <span style={{ width: `${sessionTotal.current ? (doneInSession / sessionTotal.current) * 100 : 0}%` }} />
      </div>
      <div className="session-line">
        <span>
          {doneInSession} / {sessionTotal.current}
        </span>
        {minutesLeft !== null && <span className="faint">encore ~{minutesLeft} min</span>}
        {store.canUndo && (
          <button className="btn sm ghost undo" onClick={undoAndReturn} title="Annuler la dernière note">
            ↩ Annuler
          </button>
        )}
      </div>

      <div className="review-meta">
        <span className="pill">{KIND_LABEL[card.kind]}</span>
        {isNew && <span className="pill accent">nouvelle</span>}
        {isLeech(state.cards[card.id]) ? (
          <span className="pill accent" title="Oubliée souvent : espacée d'office pour ne plus saturer la séance">
            récalcitrante
          </span>
        ) : (
          !isNew && cardState.lapses > 2 && <span className="pill accent">difficile</span>
        )}
        <span className="spacer" />
        <span>{deck.label}</span>
      </div>

      <div
        className="flashcard"
        onClick={() => !revealed && setRevealed(true)}
        style={{ cursor: revealed ? 'default' : 'pointer' }}
      >
        <div className="kind">
          {card.kind === 'kanji'
            ? 'ce kanji signifie…'
            : card.kind === 'trou'
              ? 'que manque-t-il ?'
              : card.kind === 'ecoute'
                ? 'écoute et comprends'
                : frontIsJapanese
                  ? 'que veut dire…'
                  : 'comment dit-on…'}
        </div>

        {card.kind === 'ecoute' ? (
          // Aucun texte japonais avant la réponse : tout se joue à l'oreille.
          <button
            className="btn listen-big"
            onClick={(e) => {
              e.stopPropagation()
              speak(card.speak)
            }}
            disabled={!ttsOn}
            aria-label="Réécouter"
          >
            ♪
          </button>
        ) : (
          <div
            className={`front${frontIsJapanese ? '' : ' fr'}${card.kind === 'kanji' ? ' solo' : ''}${
              card.kind === 'trou' ? ' cloze' : ''
            }`}
          >
            {card.front}
          </div>
        )}

        {/* Sur une carte à trou, le sens de la phrase est l'indice qui rend la
            réponse déterminée : sans lui, plusieurs particules conviendraient. */}
        {card.kind === 'trou' && <div className="cloze-hint">{card.romaji}</div>}

        {revealed ? (
          card.kind === 'kanji' ? (
            <>
              <div className="divider" />
              <KanjiCardBack char={card.front} tts={ttsOn} />
            </>
          ) : card.kind === 'ecoute' ? (
            <>
              <div className="divider" />
              <div className="answer jp" style={{ fontSize: 25 }}>
                {card.jp}
              </div>
              <div className="kana">{card.kana}</div>
              <div style={{ fontSize: 15, fontWeight: 500, maxWidth: '34ch' }}>{card.back}</div>
              {card.note && <div className="note">{card.note}</div>}
              <KanjiGloss jp={card.jp ?? ''} kana={card.kana} />
            </>
          ) : (
            <>
              <div className="divider" />
              <div className={`answer${frontIsJapanese ? '' : ' jp'}`}>{card.back}</div>
              {card.kind === 'trou' && (
                <div className="cloze-full jp">{card.front.replace('____', card.back)}</div>
              )}
              {card.kana !== card.back && card.kana !== card.front && (
                <div className="kana">{card.kana}</div>
              )}
              {state.settings.showRomaji && card.kind !== 'trou' && (
                <div className="romaji">{card.romaji}</div>
              )}
              {card.note && <div className="note">{card.note}</div>}
              {/* Pourquoi ces kanji dans ce mot, et comment ils se lisent ici. */}
              <KanjiGloss
                jp={card.kind === 'trou' ? card.front.replace('____', card.back) : frontIsJapanese ? card.front : card.back}
                kana={card.kana}
              />
            </>
          )
        ) : (
          <div className="faint" style={{ fontSize: 12.5 }}>
            Clique ou <span className="kbd">espace</span> pour révéler
          </div>
        )}
      </div>

      {revealed ? (
        <div className="grades">
          {GRADES.map((g, i) => (
            <button key={g.key} className="grade" data-tone={g.tone} onClick={() => answer(g.key)}>
              <b>{g.label}</b>
              <span>{previewInterval(cardState, g.key, today)}</span>
              <div style={{ marginTop: 4 }}>
                <span className="kbd">{i + 1}</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 8, marginTop: 14, justifyContent: 'center' }}>
          <button className="btn primary" onClick={() => setRevealed(true)}>
            Révéler la réponse
          </button>
          <button className="btn" onClick={() => speak(card.speak)} disabled={!ttsOn}>
            ♪ Écouter
          </button>
        </div>
      )}

      <div className="hint">
        <span className="kbd">espace</span> révéler / valider · <span className="kbd">1</span>–
        <span className="kbd">4</span> noter · <span className="kbd">r</span> réécouter
      </div>
    </div>
  )
}
