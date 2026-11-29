import { useState } from 'react'
import { N5_GRAMMAR, N5_POINT_COUNT } from '../data/n5-grammar'
import { N5_KANJI, N5_KANJI_COUNT } from '../data/n5-kanji'
import { ALL_CARDS, type DeckId } from '../data/cards'
import { maturity } from '../lib/srs'
import { SpeakButton } from '../components/SpeakButton'
import type { Store } from '../lib/useStore'

export function N5({ store, onOpenDeck }: { store: Store; onOpenDeck: (id: DeckId) => void }) {
  const [mode, setMode] = useState<'kanji' | 'grammaire'>('kanji')
  const tts = store.state.settings.ttsEnabled
  const n5Deck = store.deck('n5')

  const activeLessons = store.state.n5Lessons.length
  const knownKanji = N5_KANJI.flatMap((l) => l.chars).filter((k) => {
    const m = maturity(store.state.cards[`k-${k.char}:k`])
    return m === 'jeune' || m === 'mûre'
  }).length
  const donePoints = store.state.doneN5Points.length

  return (
    <>
      <h2 className="section-title">Parcours N5 五級</h2>
      <p className="section-sub">
        Une piste parallèle, systématique celle-ci : les {N5_KANJI_COUNT} kanji et les {N5_POINT_COUNT} points
        de grammaire du niveau N5, dans un ordre où chaque étape ne dépend que des précédentes. Complémentaire
        de la piste voyage, qui privilégie la rentabilité immédiate.
      </p>

      <div className="stats" style={{ marginBottom: 18 }}>
        <div className="stat">
          <div className="n">
            {knownKanji}
            <span className="faint" style={{ fontSize: 15 }}>
              /{N5_KANJI_COUNT}
            </span>
          </div>
          <div className="l">kanji acquis</div>
        </div>
        <div className="stat">
          <div className="n">
            {activeLessons}
            <span className="faint" style={{ fontSize: 15 }}>
              /{N5_KANJI.length}
            </span>
          </div>
          <div className="l">leçons en révision</div>
        </div>
        <div className="stat">
          <div className="n">
            {donePoints}
            <span className="faint" style={{ fontSize: 15 }}>
              /{N5_POINT_COUNT}
            </span>
          </div>
          <div className="l">points de grammaire lus</div>
        </div>
      </div>

      <div className="notice">
        <b>Le JLPT ne publie plus de liste officielle depuis 2010.</b> Ce qui suit est la liste consensuelle
        des manuels. Sache aussi que le N5 demande environ 800 mots de vocabulaire : les {N5_KANJI_COUNT} kanji
        et la grammaire ci-dessous en sont la charpente, pas la totalité.
      </div>

      {n5Deck.queue.length > 0 && (
        <div className="hero" style={{ marginBottom: 18 }}>
          <h2>Paquet Kanji N5</h2>
          <p>
            {n5Deck.due.length} carte{n5Deck.due.length === 1 ? '' : 's'} à revoir dans ce paquet, indépendant
            de tes révisions de voyage.
          </p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => onOpenDeck('n5')}>
              Réviser les kanji ({n5Deck.queue.length})
            </button>
          </div>
        </div>
      )}

      <div className="toolbar">
        <button className="chip" aria-pressed={mode === 'kanji'} onClick={() => setMode('kanji')}>
          Kanji — {N5_KANJI.length} leçons
        </button>
        <button className="chip" aria-pressed={mode === 'grammaire'} onClick={() => setMode('grammaire')}>
          Grammaire — {N5_GRAMMAR.length} unités
        </button>
      </div>

      {mode === 'kanji' ? <KanjiLessons store={store} tts={tts} /> : <GrammarUnits store={store} tts={tts} />}
    </>
  )
}

function KanjiLessons({ store, tts }: { store: Store; tts: boolean }) {
  return (
    <>
      {N5_KANJI.map((lesson) => {
        const active = store.state.n5Lessons.includes(lesson.id)
        const learned = lesson.chars.filter((k) => {
          const m = maturity(store.state.cards[`k-${k.char}:k`])
          return m === 'jeune' || m === 'mûre'
        }).length
        return (
          <details key={lesson.id} className="gram" open={lesson.order === 1}>
            <summary>
              <span className="g-n">{lesson.order}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span className="g-title">
                  {lesson.title}{' '}
                  <span className="jp faint" style={{ fontSize: 14 }}>
                    {lesson.chars.map((c) => c.char).join('')}
                  </span>
                </span>
                <span className="g-summary" style={{ display: 'block' }}>
                  {lesson.blurb}
                </span>
              </span>
              <span className={active ? 'pill green' : 'pill'} style={{ marginRight: 8 }}>
                {active ? `${learned}/${lesson.chars.length} acquis` : `${lesson.chars.length} kanji`}
              </span>
            </summary>
            <div className="g-body">
              {lesson.chars.map((k) => (
                <div key={k.char} className="kanji-row">
                  <div className="kj-char jp">{k.char}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="kj-meaning">{k.meaning}</div>
                    <div className="kj-readings">
                      {k.on.length > 0 && (
                        <span>
                          <span className="faint">ON </span>
                          {k.on.join('・')}
                        </span>
                      )}
                      {k.kun.length > 0 && (
                        <span style={{ marginLeft: k.on.length ? 12 : 0 }}>
                          <span className="faint">KUN </span>
                          {k.kun.join('・')}
                        </span>
                      )}
                    </div>
                    <div className="kj-examples">
                      {k.examples.map((e) => (
                        <div key={e.jp} className="kj-ex">
                          <span className="jp">{e.jp}</span>
                          <span className="faint jp"> {e.kana}</span>
                          <span> — {e.fr}</span>
                          <SpeakButton text={e.kana} enabled={tts} />
                        </div>
                      ))}
                    </div>
                    {k.note && <div className="note-line">{k.note}</div>}
                  </div>
                </div>
              ))}
              <button
                className={active ? 'btn sm primary' : 'btn sm'}
                style={{ marginTop: 14 }}
                onClick={() => store.toggleN5Lesson(lesson.id)}
              >
                {active ? '✓ Dans mes révisions' : 'Ajouter à mes révisions'}
              </button>
              <p className="muted" style={{ fontSize: 12, marginTop: 7 }}>
                {active
                  ? 'Ces kanji apparaissent dans le module Réviser, mêlés au reste.'
                  : 'Lis d\'abord la leçon, puis ajoute-la : les kanji rejoindront ta file de révision quotidienne.'}
              </p>
            </div>
          </details>
        )
      })}
    </>
  )
}

function GrammarUnits({ store, tts }: { store: Store; tts: boolean }) {
  return (
    <>
      {N5_GRAMMAR.map((unit) => {
        const done = unit.points.filter((p) => store.state.doneN5Points.includes(p.id)).length
        return (
          <div key={unit.id}>
            <h3 className="block-title">
              Unité {unit.order} — {unit.title}
              <span className="faint" style={{ marginLeft: 8, textTransform: 'none', letterSpacing: 0 }}>
                {done}/{unit.points.length}
              </span>
            </h3>
            <p className="muted" style={{ fontSize: 12.5, marginBottom: 10 }}>
              {unit.blurb}
            </p>
            {unit.points.map((p) => {
              const isDone = store.state.doneN5Points.includes(p.id)
              return (
                <details key={p.id} className="gram">
                  <summary>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="g-title">
                        {p.title} {isDone && <span className="pill green">lu</span>}
                      </span>
                      <span className="g-summary" style={{ display: 'block' }}>
                        {p.summary}
                      </span>
                    </span>
                  </summary>
                  <div className="g-body">
                    <div className="structure jp">{p.structure}</div>
                    {p.body.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                    <div style={{ marginTop: 12 }}>
                      {p.examples.map((ex) => (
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
                    {p.pitfall && (
                      <div className="pitfall">
                        <b>À noter — </b>
                        {p.pitfall}
                      </div>
                    )}
                    <button
                      className={isDone ? 'btn sm primary' : 'btn sm'}
                      style={{ marginTop: 14 }}
                      onClick={() => store.toggleN5Point(p.id)}
                    >
                      {isDone ? '✓ Lu' : 'Marquer comme lu'}
                    </button>
                  </div>
                </details>
              )
            })}
          </div>
        )
      })}
      <div className="hint">
        Total : {N5_POINT_COUNT} points. À raison de deux ou trois par semaine, le programme N5 tient sur six
        mois — soit exactement la durée qui te sépare du départ.
      </div>
    </>
  )
}

/** Nombre de cartes de kanji réellement dans la file, pour affichage ailleurs. */
export const N5_CARD_COUNT = ALL_CARDS.filter((c) => c.kind === 'kanji').length
