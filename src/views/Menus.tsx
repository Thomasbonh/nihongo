import { useState } from 'react'
import { MENU_ENTRIES, SAMPLE_MENUS } from '../data/menu'
import type { MenuEntry } from '../data/types'
import { SpeakButton } from '../components/SpeakButton'
import type { Store } from '../lib/useStore'

const GROUPS: { key: MenuEntry['group']; label: string; blurb: string }[] = [
  { key: 'cuisson', label: 'Cuisson', blurb: 'Les 7 kanji qui décodent la moitié d\'un menu. À apprendre en premier.' },
  { key: 'viande', label: 'Viandes', blurb: '牛 豚 鶏 : savoir ce que tu commandes.' },
  { key: 'mer', label: 'Poissons & fruits de mer', blurb: 'Beaucoup s\'écrivent aussi en katakana.' },
  { key: 'base', label: 'Bases', blurb: 'Riz, nouilles, bouillons, sauces.' },
  { key: 'legume', label: 'Légumes', blurb: 'Souvent en hiragana sur les cartes.' },
  { key: 'service', label: 'Structure & service', blurb: 'Formules, portions, mentions de prix.' },
  { key: 'boisson', label: 'Boissons', blurb: 'La section la plus rentable en izakaya.' },
]

interface Props {
  store: Store
}

export function Menus({ store }: Props) {
  const [mode, setMode] = useState<'reference' | 'entrainement'>('reference')
  const tts = store.state.settings.ttsEnabled

  return (
    <>
      <h2 className="section-title">Lire un menu 献立を読む</h2>
      <p className="section-sub">
        Un menu japonais se décode par recomposition : un ingrédient, un mode de cuisson, une forme de plat.
        Apprends les briques et tu comprendras des plats que tu n'as jamais vus.
      </p>

      <div className="toolbar">
        <button
          className="chip"
          aria-pressed={mode === 'reference'}
          onClick={() => setMode('reference')}
        >
          Référence
        </button>
        <button
          className="chip"
          aria-pressed={mode === 'entrainement'}
          onClick={() => setMode('entrainement')}
        >
          Menus à déchiffrer
        </button>
      </div>

      {mode === 'reference' ? (
        GROUPS.map((g) => {
          const items = MENU_ENTRIES.filter((m) => m.group === g.key)
          if (items.length === 0) return null
          return (
            <div key={g.key}>
              <h3 className="block-title">
                {g.label} — {items.length}
              </h3>
              <p className="muted" style={{ fontSize: 12.5, marginBottom: 10 }}>
                {g.blurb}
              </p>
              <div className="card-box">
                {items.map((m) => (
                  <div key={m.id} className="row">
                    <div className="jp-main">{m.jp}</div>
                    <div className="body">
                      <div className="kana-line">{m.kana}</div>
                      <div className="fr-line">{m.fr}</div>
                      {m.note && <div className="note-line">{m.note}</div>}
                      {m.examples && m.examples.length > 0 && (
                        <div className="note-line">
                          {m.examples.map((e, i) => (
                            <span key={e.jp}>
                              {i > 0 && ' · '}
                              <span className="jp">{e.jp}</span> <span className="faint">({e.kana})</span>{' '}
                              {e.fr}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <SpeakButton text={m.kana} enabled={tts} />
                  </div>
                ))}
              </div>
            </div>
          )
        })
      ) : (
        <Training tts={tts} />
      )}
    </>
  )
}

function Training({ tts }: { tts: boolean }) {
  const [openMenu, setOpenMenu] = useState(SAMPLE_MENUS[0].id)
  const [revealed, setRevealed] = useState<Set<string>>(new Set())

  const toggle = (key: string) =>
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  const menu = SAMPLE_MENUS.find((m) => m.id === openMenu)!

  return (
    <>
      <div className="notice">
        Lis chaque ligne et essaie de deviner le plat avant de cliquer. L'objectif n'est pas de tout
        connaître, mais de reconnaître assez de briques pour choisir sans risque.
      </div>

      <div className="toolbar">
        {SAMPLE_MENUS.map((m) => (
          <button
            key={m.id}
            className="chip"
            aria-pressed={m.id === openMenu}
            onClick={() => setOpenMenu(m.id)}
          >
            <span className="jp">{m.place.split(' — ')[0]}</span>
          </button>
        ))}
      </div>

      <div className="menu-board">
        <header>
          <h4>{menu.place}</h4>
          <p>{menu.blurb}</p>
        </header>
        {menu.items.map((item) => {
          const key = `${menu.id}:${item.jp}`
          const open = revealed.has(key)
          return (
            <div key={key} className="menu-item">
              <div style={{ minWidth: 0 }}>
                <div className="mi-jp">{item.jp}</div>
                {open && <div className="mi-kana">{item.kana}</div>}
              </div>
              <div className="mi-price">{item.price}</div>
              <SpeakButton text={item.kana} enabled={tts} />
              {!open ? (
                <button className="btn sm" onClick={() => toggle(key)}>
                  Révéler
                </button>
              ) : (
                <button className="btn sm ghost" onClick={() => toggle(key)}>
                  Masquer
                </button>
              )}
              {open && (
                <div className="mi-reveal">
                  <b>{item.fr}</b>
                  <div className="mi-breakdown">{item.breakdown}</div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="hint">
        Astuce : si tu ne reconnais qu'un seul kanji d'un plat, c'est souvent suffisant. 焼 = grillé, 揚 =
        frit, 丼 = sur du riz.
      </div>
    </>
  )
}
