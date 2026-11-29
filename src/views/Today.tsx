import type { DeckId } from '../data/cards'
import { TRIP_DATE, currentWeek } from '../data/plan'
import { daysBetween } from '../lib/srs'
import type { Store } from '../lib/useStore'

interface Props {
  store: Store
  onOpenDeck: (id: DeckId) => void
  goto: (tab: string) => void
}

export function Today({ store, onOpenDeck, goto }: Props) {
  const { stats, state, today, decks } = store
  const daysLeft = daysBetween(today, TRIP_DATE)
  const week = currentWeek(today)
  const seen = Object.keys(state.cards).length
  const totalQueue = decks.reduce((n, d) => n + d.queue.length, 0)

  const minutes = store.minutesFor(totalQueue)
  // Le paquet qui a le plus de retard passe en premier ; l'enchaînement des
  // autres est ensuite automatique, donc un seul geste suffit pour tout faire.
  const firstDeck = [...decks].sort((a, b) => b.due.length - a.due.length).find((d) => d.queue.length > 0)
  const daysSinceLast =
    state.streak.last === null ? null : daysBetween(state.streak.last, today)

  return (
    <>
      {/* L'action avant l'information : le premier écran doit mener à réviser,
          pas à lire un tableau de bord. */}
      {firstDeck ? (
        <button className="start-cta" onClick={() => onOpenDeck(firstDeck.id)}>
          <span className="start-main">Réviser {totalQueue} carte{totalQueue === 1 ? '' : 's'}</span>
          <span className="start-sub">
            {minutes !== null && `environ ${minutes} min`}
            {totalQueue > 1 && ' · les paquets s\'enchaînent tout seuls'}
          </span>
        </button>
      ) : (
        seen > 0 && (
          <div className="start-cta done">
            <span className="start-main">Tout est à jour</span>
            <span className="start-sub">
              Réviser en avance n'apporte rien — reviens demain.
            </span>
          </div>
        )
      )}

      <div className="stats" style={{ marginBottom: 20 }}>
        <div className="stat">
          <div className="n">{daysLeft}</div>
          <div className="l">jours avant le départ</div>
        </div>
        <div className="stat">
          {/* Un « 0 jours d'affilée » ne motive personne : on affiche plutôt la
              dernière séance, qui est une information et non un reproche. */}
          {state.streak.current > 0 ? (
            <>
              <div className="n">{state.streak.current}</div>
              <div className="l">jours d'affilée</div>
            </>
          ) : (
            <>
              <div className="n">{daysSinceLast === null ? '—' : daysSinceLast}</div>
              <div className="l">
                {daysSinceLast === null ? 'jamais révisé' : 'jours depuis la dernière séance'}
              </div>
            </>
          )}
        </div>
        <div className="stat">
          <div className="n">{stats.reviewedToday}</div>
          <div className="l">révisions aujourd'hui</div>
        </div>
        <div className="stat">
          <div className="n">{stats.known + stats.mature}</div>
          <div className="l">cartes acquises</div>
        </div>
      </div>

      {/* Le stockage local est fragile : vidage des données du site, changement
          d'appareil, purge iOS. Un rappel discret vaut mieux qu'un regret. */}
      {seen >= 20 && (store.daysSinceExport === null || store.daysSinceExport >= 14) && (
        <div className="backup-nudge">
          <div>
            <b>Sauvegarde ta progression.</b>{' '}
            {store.daysSinceExport === null
              ? 'Tu n\'as encore jamais exporté.'
              : `Dernier export il y a ${store.daysSinceExport} jours.`}{' '}
            Elle vit uniquement dans ce navigateur : vider les données du site ou changer d'appareil
            l'effacerait.
          </div>
          <button className="btn sm primary" onClick={store.exportState}>
            Exporter maintenant
          </button>
        </div>
      )}

      <h3 className="block-title">Paquets</h3>
      <div className="decks">
        {decks.map((d) => {
          const newCount = Math.min(
            Math.max(0, d.newQuota - d.newToday),
            d.fresh.length,
          )
          const empty = d.total === 0
          return (
            <button
              key={d.id}
              className="deck"
              onClick={() => onOpenDeck(d.id)}
              disabled={d.queue.length === 0}
            >
              <div className="deck-head">
                <span className="deck-jp jp">{d.jp}</span>
                <span className="deck-name">{d.label}</span>
                <span className="deck-counts">
                  <span className="deck-due" title="à revoir">
                    {d.due.length}
                  </span>
                  <span className="deck-new" title="nouvelles">
                    +{newCount}
                  </span>
                </span>
              </div>
              <div className="deck-blurb">
                {empty && d.id === 'n5'
                  ? 'Vide : active une leçon depuis Apprendre → Parcours N5.'
                  : d.blurb}
              </div>
              <div className="bar">
                <span style={{ width: `${d.total ? (d.seen / d.total) * 100 : 0}%` }} />
              </div>
              <div className="deck-foot faint">
                {d.seen} / {d.total} cartes vues · {d.mature} tenues plus de 3 semaines
                {d.queue.length === 0 && d.total > 0 && ' · à jour'}
              </div>
            </button>
          )
        })}
      </div>

      {totalQueue === 0 && seen > 0 && (
        <div className="notice" style={{ marginTop: 16 }}>
          Envie de continuer quand même ? Le shadowing d'un dialogue et le déchiffrage d'un menu se font
          hors révision, et cinq minutes à répéter à voix haute valent mieux que trente cartes bâclées.
        </div>
      )}

      {seen === 0 && (
        <div className="notice" style={{ marginTop: 16 }}>
          <b>Pour commencer :</b> ouvre le paquet Voyage et fais ta première séance. Le paquet Kanji N5 reste
          vide jusqu'à ce que tu actives une leçon — c'est volontaire, pour que tu choisisses ton rythme sur
          les deux pistes séparément.
        </div>
      )}

      <h3 className="block-title">Semaine {week.week} du plan</h3>
      <div className="card-box">
        <div style={{ display: 'flex', gap: 12, alignItems: 'baseline', flexWrap: 'wrap' }}>
          <strong className="jp" style={{ fontSize: 16 }}>
            {week.title}
          </strong>
          <span className="pill">à partir du {formatFr(week.start)}</span>
        </div>
        <p className="muted" style={{ fontSize: 13, margin: '4px 0 10px' }}>
          {week.focus}
        </p>
        <ul style={{ paddingLeft: 18, fontSize: 13.5, lineHeight: 1.65 }}>
          {week.targets.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <button className="btn sm" onClick={() => goto('plan')}>
            Voir tout le plan
          </button>
          <button className="btn sm" onClick={() => goto('n5')}>
            Parcours N5
          </button>
        </div>
      </div>
    </>
  )
}

function formatFr(iso: string): string {
  const [y, m, d] = iso.split('-')
  const mois = [
    'janv.',
    'févr.',
    'mars',
    'avr.',
    'mai',
    'juin',
    'juil.',
    'août',
    'sept.',
    'oct.',
    'nov.',
    'déc.',
  ]
  return `${Number(d)} ${mois[Number(m) - 1]} ${y}`
}
