import { useMemo, useState } from 'react'
import { VOCAB } from '../data/cards'
import { THEMES, type Theme } from '../data/types'
import { maturity } from '../lib/srs'
import { SpeakButton } from '../components/SpeakButton'
import { KanjiGloss } from '../components/KanjiGloss'
import type { Store } from '../lib/useStore'

interface Props {
  store: Store
}

const THEME_ORDER: Theme[] = [
  'base',
  'restaurant',
  'nourriture',
  'transport',
  'lieux',
  'social',
  'boutique',
  'hotel',
  'nombres',
  'urgence',
]

export function Vocab({ store }: Props) {
  const [theme, setTheme] = useState<Theme | 'tous'>('tous')
  const [maxPriority, setMaxPriority] = useState(3)
  const [query, setQuery] = useState('')
  const tts = store.state.settings.ttsEnabled

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return VOCAB.filter((v) => {
      if (theme !== 'tous' && v.theme !== theme) return false
      if (v.priority > maxPriority) return false
      if (!q) return true
      return (
        v.jp.includes(q) ||
        v.kana.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.fr.toLowerCase().includes(q)
      )
    })
  }, [theme, maxPriority, query])

  const byTheme = useMemo(() => {
    const map = new Map<Theme, typeof filtered>()
    for (const v of filtered) {
      const list = map.get(v.theme) ?? []
      list.push(v)
      map.set(v.theme, list)
    }
    return map
  }, [filtered])

  return (
    <>
      <h2 className="section-title">Vocabulaire 語彙</h2>
      <p className="section-sub">
        {VOCAB.length} mots et expressions, classés par thème et par priorité. La priorité 1 est le socle à
        connaître absolument avant de partir : commence par là, et n'ouvre les priorités 2 et 3 que si tu es à
        l'aise.
      </p>

      <div className="toolbar">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher (français, kana, romaji…)"
          style={{
            padding: '7px 12px',
            borderRadius: 999,
            border: '1px solid var(--line)',
            background: 'var(--bg-raised)',
            color: 'inherit',
            font: 'inherit',
            fontSize: 13,
            minWidth: 220,
          }}
        />
        <button className="chip" aria-pressed={maxPriority === 1} onClick={() => setMaxPriority(1)}>
          Essentiel
        </button>
        <button className="chip" aria-pressed={maxPriority === 2} onClick={() => setMaxPriority(2)}>
          + utile
        </button>
        <button className="chip" aria-pressed={maxPriority === 3} onClick={() => setMaxPriority(3)}>
          Tout
        </button>
      </div>

      <div className="toolbar">
        <button className="chip" aria-pressed={theme === 'tous'} onClick={() => setTheme('tous')}>
          Tous les thèmes
        </button>
        {THEME_ORDER.map((t) => (
          <button key={t} className="chip" aria-pressed={theme === t} onClick={() => setTheme(t)}>
            {THEMES[t].icon} {THEMES[t].label}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty">
          <p>Aucun résultat.</p>
        </div>
      )}

      {THEME_ORDER.filter((t) => byTheme.has(t)).map((t) => {
        const items = byTheme.get(t)!
        return (
          <div key={t}>
            <h3 className="block-title">
              {THEMES[t].icon} {THEMES[t].label} — {items.length}
            </h3>
            <p className="muted" style={{ fontSize: 12.5, marginBottom: 10 }}>
              {THEMES[t].blurb}
            </p>
            <div className="card-box">
              {items.map((v) => {
                const rec = maturity(store.state.cards[`${v.id}:r`])
                return (
                  <div key={v.id} className="row">
                    <div className="jp-main">{v.jp}</div>
                    <div className="body">
                      <div className="kana-line">
                        {v.kana}
                        {store.state.settings.showRomaji && (
                          <span className="faint"> · {v.romaji}</span>
                        )}
                      </div>
                      <div className="fr-line">
                        {v.fr}
                        {v.priority === 1 && <span className="pill accent" style={{ marginLeft: 7 }}>1</span>}
                        {rec !== 'nouvelle' && (
                          <span className="pill green" style={{ marginLeft: 5 }}>
                            {rec}
                          </span>
                        )}
                      </div>
                      {v.note && <div className="note-line">{v.note}</div>}
                      <KanjiGloss jp={v.jp} kana={v.kana} />
                    </div>
                    <SpeakButton text={v.kana} enabled={tts} />
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </>
  )
}
