import { useCallback, useMemo, useState } from 'react'
import { ALL_CARDS, type Card } from '../data/cards'
import { THEMES, type Theme } from '../data/types'
import { maturity } from '../lib/srs'
import { speak } from '../lib/speech'
import type { Store } from '../lib/useStore'

/** Scénarios évalués, dans l'ordre où ils comptent pour un voyage. */
const SCENARIOS: { theme: Theme; label: string; why: string }[] = [
  { theme: 'base', label: 'Politesse de base', why: 'Interpeller, remercier, refuser, faire répéter.' },
  { theme: 'nourriture', label: 'Lire un menu', why: 'Identifier ingrédient, cuisson et forme du plat.' },
  { theme: 'restaurant', label: 'Commander et payer', why: 'Entrer, choisir, signaler une allergie, régler.' },
  { theme: 'nombres', label: 'Prix et heures', why: 'Comprendre un montant, un horaire, une quantité.' },
  { theme: 'transport', label: 'Trains', why: 'Acheter un billet, trouver la bonne voie.' },
  { theme: 'lieux', label: 'S\'orienter', why: 'Demander son chemin et comprendre la réponse.' },
  { theme: 'boutique', label: 'Acheter', why: 'Prix, taille, détaxe, refuser un sac.' },
  { theme: 'hotel', label: 'Hôtel', why: 'Check-in, horaires, bains.' },
  { theme: 'social', label: 'Converser', why: 'Se présenter, réagir, relancer.' },
  { theme: 'urgence', label: 'Imprévus', why: 'Douleur, pharmacie, objet perdu.' },
]

type Verdict = 'prêt' | 'fragile' | 'à travailler' | 'non commencé'

function verdictFor(pct: number, seen: number): Verdict {
  if (seen === 0) return 'non commencé'
  if (pct >= 75) return 'prêt'
  if (pct >= 40) return 'fragile'
  return 'à travailler'
}

function shuffle<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

interface Question {
  card: Card
  options: string[]
}

export function Test({ store }: { store: Store }) {
  const [quiz, setQuiz] = useState<{ theme: Theme; questions: Question[] } | null>(null)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])

  /** Aperçu de maîtrise calculé sur les données de révision, sans passer de test. */
  const readiness = useMemo(() => {
    return SCENARIOS.map((s) => {
      // On mesure sur les cartes essentielles de reconnaissance : savoir comprendre
      // est le seuil minimal d'un scénario ; la production vient après.
      const cards = ALL_CARDS.filter(
        (c) => c.theme === s.theme && c.priority === 1 && c.kind !== 'production',
      )
      let solid = 0
      let seen = 0
      for (const c of cards) {
        const m = maturity(store.state.cards[c.id])
        if (m !== 'nouvelle') seen++
        if (m === 'jeune' || m === 'mûre') solid++
      }
      const pct = cards.length === 0 ? 0 : Math.round((solid / cards.length) * 100)
      return { ...s, total: cards.length, seen, solid, pct, verdict: verdictFor(pct, seen) }
    })
  }, [store.state.cards])

  const startQuiz = useCallback(
    (theme: Theme) => {
      // Ne teste que ce qui a déjà été vu : interroger des cartes jamais introduites
      // ne mesure rien et ne fait que décourager.
      const seen = ALL_CARDS.filter(
        (c) => c.theme === theme && c.kind !== 'production' && store.state.cards[c.id],
      )
      const distractorPool = ALL_CARDS.filter((c) => c.theme === theme && c.kind !== 'production')
      if (seen.length < 4) return
      const picks = shuffle(seen).slice(0, Math.min(12, seen.length))
      const questions: Question[] = picks.map((card) => {
        const decoys = shuffle(distractorPool.filter((c) => c.back !== card.back))
          .slice(0, 3)
          .map((c) => c.back)
        return { card, options: shuffle([card.back, ...decoys]) }
      })
      setQuiz({ theme, questions })
      setIndex(0)
      setPicked(null)
      setAnswers([])
    },
    [store.state.cards],
  )

  if (quiz) {
    const q = quiz.questions[index]
    const done = index >= quiz.questions.length

    if (done) {
      const good = answers.filter(Boolean).length
      const pct = Math.round((good / answers.length) * 100)
      return (
        <>
          <h2 className="section-title">Bilan — {THEMES[quiz.theme].label}</h2>
          <div className="flashcard" style={{ minHeight: 200 }}>
            <div className="kind">résultat</div>
            <div className="front fr" style={{ fontSize: 44, fontVariantNumeric: 'tabular-nums' }}>
              {pct} %
            </div>
            <div className="muted">
              {good} bonnes réponses sur {answers.length}
            </div>
            <div className="note" style={{ textAlign: 'center' }}>
              {pct >= 80
                ? 'Solide. Ce scénario ne devrait pas te poser de problème sur place.'
                : pct >= 55
                  ? 'Ça passe, mais avec des hésitations. Continue les révisions quotidiennes sur ce thème.'
                  : 'Fragile. Reprends le module correspondant plutôt que d\'enchaîner les tests.'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 14 }}>
            <button className="btn" onClick={() => setQuiz(null)}>
              Retour aux scénarios
            </button>
            <button className="btn primary" onClick={() => startQuiz(quiz.theme)}>
              Refaire
            </button>
          </div>
          <div className="hint">Un bilan ne modifie jamais ton planning de révision : c'est une mesure, pas un exercice.</div>
        </>
      )
    }

    const frontIsJapanese = q.card.kind !== 'production'
    return (
      <>
        <div className="review-meta">
          <span className="pill">{THEMES[quiz.theme].label}</span>
          <span className="spacer" />
          <span>
            {index + 1} / {quiz.questions.length}
          </span>
        </div>
        <div className="flashcard" style={{ minHeight: 190 }}>
          <div className="kind">que veut dire…</div>
          <div className={`front${frontIsJapanese ? '' : ' fr'}`}>{q.card.front}</div>
          {picked && q.card.kana !== q.card.front && <div className="kana">{q.card.kana}</div>}
        </div>
        <div className="grid two" style={{ marginTop: 12 }}>
          {q.options.map((opt) => {
            const isAnswer = opt === q.card.back
            const state = !picked ? '' : isAnswer ? 'good' : picked === opt ? 'bad' : 'dim'
            return (
              <button
                key={opt}
                className="option"
                data-state={state}
                disabled={!!picked}
                onClick={() => {
                  setPicked(opt)
                  setAnswers((a) => [...a, opt === q.card.back])
                  if (store.state.settings.ttsEnabled) speak(q.card.speak)
                }}
              >
                {opt}
              </button>
            )
          })}
        </div>
        {picked && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
            <button
              className="btn primary"
              onClick={() => {
                setIndex((i) => i + 1)
                setPicked(null)
              }}
            >
              {index + 1 >= quiz.questions.length ? 'Voir le résultat' : 'Suivant'}
            </button>
          </div>
        )}
      </>
    )
  }

  return (
    <>
      <h2 className="section-title">Bilan 実力チェック</h2>
      <p className="section-sub">
        Où tu en es par rapport à ton objectif, scénario par scénario. L'aperçu ci-dessous est calculé sur tes
        données de révision ; les tests sont en choix multiple, pour mesurer ce que tu sais vraiment plutôt
        que ce que tu crois savoir en retournant une carte.
      </p>

      <div className="notice">
        <b>Pourquoi pas de test JLPT N5/N4 ?</b> Le JLPT évalue de la reconnaissance écrite et orale, sans
        aucune production parlée — et ses listes divergent de ton objectif. 丼, 定食 ou 唐揚げ, indispensables
        pour lire un menu, n'y figurent pas ; à l'inverse il exige de la grammaire dont tu n'as pas besoin pour
        deux semaines sur place. Un score N5 te dirait donc peu de chose sur ta capacité à commander un repas.
        L'échelle ci-dessous mesure directement ce que tu veux faire.
      </div>

      <div className="card-box" style={{ padding: 0, overflow: 'hidden' }}>
        {readiness.map((r) => (
          <div key={r.theme} className="scenario">
            <div className="sc-head">
              <span className="sc-icon">{THEMES[r.theme].icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="sc-label">{r.label}</div>
                <div className="sc-why">{r.why}</div>
              </div>
              <span className={`pill ${r.verdict === 'prêt' ? 'green' : r.verdict === 'non commencé' ? '' : 'accent'}`}>
                {r.verdict}
              </span>
            </div>
            <div className="sc-bar">
              <span style={{ width: `${r.pct}%` }} />
            </div>
            <div className="sc-foot">
              <span className="faint">
                {r.solid} / {r.total} cartes essentielles acquises
              </span>
              <button
                className="btn sm"
                disabled={r.seen < 4}
                onClick={() => startQuiz(r.theme)}
                title={r.seen < 4 ? 'Pas encore assez de cartes vues sur ce thème' : undefined}
              >
                {r.seen < 4 ? 'Trop tôt' : 'Me tester'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="hint">
        « Prêt » = 75 % des cartes essentielles du thème tenues au moins trois semaines sans erreur. C'est un
        seuil de confort de voyage, pas un niveau de diplôme.
      </div>
    </>
  )
}
