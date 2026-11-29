import { useCallback, useEffect, useMemo, useState } from 'react'
import { DIALOGUES } from '../data/dialogues'
import { unlockedUpTo } from '../data/plan'
import { makePriceQuestion, makeTimeQuestion, type NumberQuestion } from '../lib/numbers'
import { hasJapaneseVoice, speak, speechAvailable, stopSpeaking, warmUpVoices } from '../lib/speech'
import type { Store } from '../lib/useStore'

type Mode = 'phrases' | 'nombres'
type Speaker = 'tous' | 'eux'

interface Item {
  /** Prononcé, jamais affiché avant réponse */
  kana: string
  jp: string
  answer: string
  decoys: string[]
  hint?: string
  source?: string
}

/** Mélange sans muter l'entrée. */
function shuffle<T>(arr: T[]): T[] {
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function Listen({ store }: { store: Store }) {
  const [mode, setMode] = useState<Mode>('phrases')
  const [speaker, setSpeaker] = useState<Speaker>('tous')
  const [item, setItem] = useState<Item | null>(null)
  const [options, setOptions] = useState<string[]>([])
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState({ good: 0, total: 0 })
  const [, force] = useState(0)

  useEffect(() => {
    warmUpVoices(() => force((n) => n + 1))
    return () => stopSpeaking()
  }, [])

  const voiceReady = speechAvailable() && hasJapaneseVoice()

  /** Répliques disponibles : limitées aux dialogues ouverts par le plan. */
  const pool = useMemo(() => {
    const { dialogues } = unlockedUpTo(store.plan.week)
    const open = store.state.settings.followPlan
      ? DIALOGUES.filter((d) => dialogues.has(d.id))
      : DIALOGUES
    const usable = open.length > 0 ? open : DIALOGUES
    const lines: Item[] = []
    for (const d of usable) {
      for (const l of d.lines) {
        if (speaker === 'eux' && l.who !== 'eux') continue
        lines.push({ kana: l.kana, jp: l.jp, answer: l.fr, decoys: [], source: d.title })
      }
    }
    return lines
  }, [store.plan.week, store.state.settings.followPlan, speaker])

  const nextPhrase = useCallback(() => {
    if (pool.length < 4) return null
    const picks = shuffle(pool).slice(0, 4)
    const target = picks[0]
    return { ...target, decoys: picks.slice(1).map((p) => p.answer) }
  }, [pool])

  const nextItem = useCallback(() => {
    let next: Item | null
    if (mode === 'nombres') {
      const q: NumberQuestion = Math.random() < 0.6 ? makePriceQuestion() : makeTimeQuestion()
      next = { kana: q.kana, jp: q.kana, answer: q.answer, decoys: q.decoys, hint: q.hint }
    } else {
      next = nextPhrase()
    }
    if (!next) return
    setItem(next)
    setOptions(shuffle([next.answer, ...next.decoys]))
    setPicked(null)
    // Prononciation déclenchée dans le même geste que le clic « Suivant » :
    // iOS refuse toute synthèse vocale hors interaction utilisateur.
    speak(next.kana)
  }, [mode, nextPhrase])

  // Réinitialise en changeant de mode ou de locuteur.
  useEffect(() => {
    setItem(null)
    setPicked(null)
    setScore({ good: 0, total: 0 })
    stopSpeaking()
  }, [mode, speaker])

  const choose = (opt: string) => {
    if (picked || !item) return
    setPicked(opt)
    setScore((s) => ({ good: s.good + (opt === item.answer ? 1 : 0), total: s.total + 1 }))
  }

  return (
    <>
      <h2 className="section-title">Écoute 聴解</h2>
      <p className="section-sub">
        Le seul module sans texte japonais visible : tu entends, tu comprends, tu choisis. C'est
        l'exercice le plus proche de ce qui t'attend au comptoir — et le plus inconfortable, parce que la
        lecture ne peut plus te sauver.
      </p>

      {!voiceReady && (
        <div className="notice" style={{ borderLeft: '3px solid var(--accent)' }}>
          <b>Ce module a besoin d'une voix japonaise.</b> Sans elle, il ne peut rien te faire entendre. Sur
          Windows : Paramètres → Heure et langue → Langue et région → Ajouter une langue → 日本語, avec les
          fonctionnalités vocales, puis redémarre le navigateur. Sur iPhone et Android, la voix japonaise est
          généralement déjà présente.
        </div>
      )}

      <div className="toolbar">
        <button className="chip" aria-pressed={mode === 'phrases'} onClick={() => setMode('phrases')}>
          Phrases
        </button>
        <button className="chip" aria-pressed={mode === 'nombres'} onClick={() => setMode('nombres')}>
          Nombres &amp; prix
        </button>
        {mode === 'phrases' && (
          <>
            <span className="faint" style={{ fontSize: 12, marginLeft: 6 }}>
              locuteur :
            </span>
            <button className="chip" aria-pressed={speaker === 'tous'} onClick={() => setSpeaker('tous')}>
              tous
            </button>
            <button className="chip" aria-pressed={speaker === 'eux'} onClick={() => setSpeaker('eux')}>
              le personnel
            </button>
          </>
        )}
        {score.total > 0 && (
          <span className="pill" style={{ marginLeft: 'auto' }}>
            {score.good} / {score.total}
          </span>
        )}
      </div>

      {mode === 'phrases' && pool.length < 4 && (
        <div className="notice">
          Pas encore assez de dialogues ouverts par le plan pour proposer un choix. Le module s'active en
          semaine 2, ou tout de suite si tu désactives « suivre le plan » dans les réglages.
        </div>
      )}

      <div className="flashcard" style={{ minHeight: 210 }}>
        {!item ? (
          <>
            <div className="kind">prêt ?</div>
            <p className="muted" style={{ fontSize: 13.5, maxWidth: '40ch' }}>
              {mode === 'nombres'
                ? 'Tu entendras un prix ou une heure. Choisis ce que tu as compris.'
                : 'Tu entendras une réplique de dialogue. Choisis sa traduction.'}
            </p>
            <button
              className="btn primary"
              onClick={nextItem}
              disabled={!voiceReady || (mode === 'phrases' && pool.length < 4)}
            >
              Commencer
            </button>
          </>
        ) : (
          <>
            <div className="kind">écoute</div>
            <button
              className="btn"
              onClick={() => speak(item.kana)}
              style={{ fontSize: 26, padding: '18px 30px', borderRadius: 999 }}
              aria-label="Réécouter"
            >
              ♪
            </button>
            {picked ? (
              <>
                <div className="divider" />
                <div className="answer jp" style={{ fontSize: 24 }}>
                  {item.jp}
                </div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>{item.answer}</div>
                {item.source && <div className="romaji">{item.source}</div>}
                {picked !== item.answer && item.hint && <div className="note">{item.hint}</div>}
              </>
            ) : (
              <div className="faint" style={{ fontSize: 12.5 }}>
                Réécoute autant que nécessaire, puis choisis ci-dessous
              </div>
            )}
          </>
        )}
      </div>

      {item && (
        <>
          <div className="grid two" style={{ marginTop: 12 }}>
            {options.map((opt) => {
              const isAnswer = opt === item.answer
              const state = !picked ? '' : isAnswer ? 'good' : picked === opt ? 'bad' : 'dim'
              return (
                <button
                  key={opt}
                  className="option"
                  data-state={state}
                  onClick={() => choose(opt)}
                  disabled={!!picked}
                >
                  {opt}
                </button>
              )
            })}
          </div>
          {picked && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
              <button className="btn primary" onClick={nextItem}>
                Suivant
              </button>
            </div>
          )}
        </>
      )}

      <div className="hint">
        En « Nombres &amp; prix », les leurres sont volontairement proches : ordre de grandeur (千 vs 万) et
        chiffre des centaines. C'est là que l'oreille décroche à la caisse.
      </div>
    </>
  )
}
