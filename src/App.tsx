import { useEffect, useState } from 'react'
import type { DeckId } from './data/cards'
import { TRIP_DATE } from './data/plan'
import { daysBetween } from './lib/srs'
import { warmUpVoices } from './lib/speech'
import { useStore } from './lib/useStore'
import { Nav, type NavGroup } from './components/Nav'
import { Today } from './views/Today'
import { Review } from './views/Review'
import { Menus } from './views/Menus'
import { Speak } from './views/Speak'
import { Grammar } from './views/Grammar'
import { Vocab } from './views/Vocab'
import { Plan } from './views/Plan'
import { Listen } from './views/Listen'
import { N5 } from './views/N5'
import { Test } from './views/Test'
import { Settings } from './views/Settings'

type TabKey =
  | 'aujourdhui'
  | 'reviser'
  | 'n5'
  | 'ecoute'
  | 'menus'
  | 'parler'
  | 'grammaire'
  | 'bilan'
  | 'vocabulaire'
  | 'plan'
  | 'reglages'

export function App() {
  const store = useStore()
  const [tab, setTab] = useState<TabKey>('aujourdhui')
  const [deckId, setDeckId] = useState<DeckId>('voyage')
  const daysLeft = daysBetween(store.today, TRIP_DATE)

  useEffect(() => {
    warmUpVoices()
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [tab])

  const totalDue = store.decks.reduce((n, d) => n + d.queue.length, 0)

  const groups: NavGroup[] = [
    { key: 'g-today', label: 'Aujourd\'hui', items: [{ key: 'aujourdhui', label: 'Aujourd\'hui' }] },
    {
      key: 'g-review',
      label: 'Réviser',
      items: [{ key: 'reviser', label: 'Réviser', badge: totalDue }],
    },
    {
      key: 'g-learn',
      label: 'Apprendre',
      items: [
        { key: 'n5', label: 'Parcours N5' },
        { key: 'menus', label: 'Lire un menu' },
        { key: 'parler', label: 'Dialogues' },
        { key: 'ecoute', label: 'Écoute' },
        { key: 'grammaire', label: 'Grammaire voyage' },
        { key: 'vocabulaire', label: 'Vocabulaire' },
      ],
    },
    {
      key: 'g-track',
      label: 'Suivi',
      items: [
        { key: 'bilan', label: 'Bilan' },
        { key: 'plan', label: 'Plan 24 semaines' },
        { key: 'reglages', label: 'Réglages' },
      ],
    },
  ]

  const openDeck = (id: DeckId) => {
    setDeckId(id)
    setTab('reviser')
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            日本語
            <small>objectif Japon</small>
          </div>
          <div className="countdown">
            <b>J−{daysLeft}</b>
            départ mi-janvier 2027
          </div>
        </div>
        <Nav groups={groups} current={tab} onSelect={(k) => setTab(k as TabKey)} />
      </header>

      <main>
        {tab === 'aujourdhui' && (
          <Today store={store} onOpenDeck={openDeck} goto={(t) => setTab(t as TabKey)} />
        )}
        {tab === 'reviser' && (
          <Review
            store={store}
            deckId={deckId}
            onPickDeck={setDeckId}
            onDone={() => setTab('aujourdhui')}
          />
        )}
        {tab === 'ecoute' && <Listen store={store} />}
        {tab === 'menus' && <Menus store={store} />}
        {tab === 'parler' && <Speak store={store} />}
        {tab === 'grammaire' && <Grammar store={store} />}
        {tab === 'n5' && <N5 store={store} onOpenDeck={openDeck} />}
        {tab === 'bilan' && <Test store={store} />}
        {tab === 'vocabulaire' && <Vocab store={store} />}
        {tab === 'plan' && <Plan store={store} />}
        {tab === 'reglages' && <Settings store={store} />}
      </main>
    </div>
  )
}
