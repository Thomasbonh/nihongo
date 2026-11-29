import { DIALOGUES } from '../data/dialogues'
import { GRAMMAR } from '../data/grammar'
import { THEMES } from '../data/types'
import { PLAN, TRIP_DATE, currentWeek } from '../data/plan'
import { daysBetween } from '../lib/srs'
import type { Store } from '../lib/useStore'

interface Props {
  store: Store
}

export function Plan({ store }: Props) {
  const { today } = store
  const activeWeek = currentWeek(today).week
  const daysLeft = daysBetween(today, TRIP_DATE)

  return (
    <>
      <h2 className="section-title">Plan sur 24 semaines 計画</h2>
      <p className="section-sub">
        Du 3 août 2026 au départ, mi-janvier 2027 — {daysLeft} jours restants. Rythme visé : 20 minutes par
        jour, pas deux heures le dimanche. Les semaines 5, 17 et 22 sont des semaines de consolidation sans
        nouveau contenu : elles sont volontairement là, ne les saute pas.
      </p>

      <div className="notice">
        <b>Si tu prends du retard</b>, ne rattrape pas en accélérant : garde les révisions à jour et décale
        simplement les nouveaux thèmes. Une carte revue à temps vaut mieux que trois cartes vues une fois.
      </div>

      {PLAN.map((w) => {
        const done = store.state.doneWeeks.includes(w.week)
        const isCurrent = w.week === activeWeek
        return (
          <div
            key={w.week}
            className={`week${done ? ' done' : ''}${isCurrent && !done ? ' current' : ''}`}
          >
            <div className="week-n">
              <b>{w.week}</b>
              <span>{formatShort(w.start)}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 9, alignItems: 'baseline', flexWrap: 'wrap' }}>
                <h4>{w.title}</h4>
                {isCurrent && !done && <span className="pill accent">en cours</span>}
                {done && <span className="pill green">fait</span>}
              </div>
              <p className="focus">{w.focus}</p>
              <ul>
                {w.targets.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {Boolean(w.themes?.length || w.dialogues?.length) && (
                <p style={{ fontSize: 12.5, marginTop: 7 }} className="muted">
                  Ouvre dans les révisions :{' '}
                  {[
                    ...(w.themes ?? []).map((t) => `${THEMES[t].icon} ${THEMES[t].label}`),
                    ...(w.dialogues ?? []).map(
                      (id) => `« ${DIALOGUES.find((d) => d.id === id)?.title ?? id} »`,
                    ),
                  ].join(' · ')}
                </p>
              )}
              {w.grammar && w.grammar.length > 0 && (
                <p style={{ fontSize: 12.5, marginTop: 7 }} className="muted">
                  Fiches de grammaire :{' '}
                  {w.grammar
                    .map((id) => GRAMMAR.find((g) => g.id === id)?.title ?? id)
                    .join(' · ')}
                </p>
              )}
              <button
                className={done ? 'btn sm primary' : 'btn sm'}
                style={{ marginTop: 10 }}
                onClick={() => store.toggleWeek(w.week)}
              >
                {done ? '✓ Semaine terminée' : 'Marquer comme terminée'}
              </button>
            </div>
          </div>
        )
      })}

      <h3 className="block-title">Ce que tu sauras faire en janvier</h3>
      <div className="card-box">
        <ul style={{ paddingLeft: 18, fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>
          <li>
            <b>Lire un menu</b> et savoir avec certitude si un plat contient de la viande, du poisson, s'il est
            frit, grillé ou mijoté, et s'il est servi sur du riz.
          </li>
          <li>
            <b>Commander seul</b> dans un restaurant sans anglais, machine à tickets comprise, signaler une
            allergie et demander l'addition.
          </li>
          <li>
            <b>Te déplacer</b> : acheter un billet au guichet, vérifier qu'un train va au bon endroit, demander
            et comprendre une direction.
          </li>
          <li>
            <b>Tenir cinq minutes de conversation</b> : te présenter, dire d'où tu viens, ce que tu aimes,
            combien de temps tu restes, et poser des questions en retour.
          </li>
          <li>
            <b>Gérer un imprévu</b> : expliquer un symptôme en pharmacie, signaler un objet perdu.
          </li>
        </ul>
        <p className="muted" style={{ fontSize: 12.5, marginTop: 12 }}>
          Ce que tu ne sauras pas faire : suivre une conversation entre Japonais, lire un journal, ou parler de
          sujets abstraits. C'est normal et hors périmètre — un voyage de deux semaines n'en a pas besoin.
        </p>
      </div>
    </>
  )
}

function formatShort(iso: string): string {
  const [, m, d] = iso.split('-')
  return `${Number(d)}/${Number(m)}`
}
