import { GRAMMAR } from '../data/grammar'
import { SpeakButton } from '../components/SpeakButton'
import type { Store } from '../lib/useStore'

interface Props {
  store: Store
}

export function Grammar({ store }: Props) {
  const tts = store.state.settings.ttsEnabled
  const doneCount = store.state.doneGrammar.length

  return (
    <>
      <h2 className="section-title">Grammaire 文法</h2>
      <p className="section-sub">
        Vingt fiches, classées par rentabilité et non par ordre scolaire. Chacune débloque des phrases
        utilisables immédiatement. Une par semaine suffit — {doneCount} / {GRAMMAR.length} lues.
      </p>

      {GRAMMAR.map((g) => {
        const done = store.state.doneGrammar.includes(g.id)
        return (
          <details key={g.id} className="gram">
            <summary>
              <span className="g-n">{g.order}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span className="g-title">
                  {g.title} {done && <span className="pill green">lu</span>}
                </span>
                <span className="g-summary" style={{ display: 'block' }}>
                  {g.summary}
                </span>
              </span>
            </summary>
            <div className="g-body">
              {g.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <div style={{ marginTop: 14 }}>
                {g.examples.map((ex) => (
                  <div key={ex.jp} className="ex">
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="e-jp">{ex.jp}</div>
                      {ex.kana !== ex.jp && <div className="e-kana">{ex.kana}</div>}
                    </div>
                    <div className="e-fr">{ex.fr}</div>
                    <SpeakButton text={ex.kana} enabled={tts} />
                  </div>
                ))}
              </div>

              {g.pitfall && (
                <div className="pitfall">
                  <b>À noter — </b>
                  {g.pitfall}
                </div>
              )}

              <button
                className={done ? 'btn sm primary' : 'btn sm'}
                style={{ marginTop: 14 }}
                onClick={() => store.toggleGrammar(g.id)}
              >
                {done ? '✓ Fiche lue' : 'Marquer comme lue'}
              </button>
            </div>
          </details>
        )
      })}
    </>
  )
}
