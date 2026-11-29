import { useEffect, useState } from 'react'
import { DECKS } from '../data/cards'
import { hasJapaneseVoice, speak, speechAvailable, warmUpVoices } from '../lib/speech'
import type { Store } from '../lib/useStore'

interface Props {
  store: Store
}

export function Settings({ store }: Props) {
  const { settings } = store.state
  const [, force] = useState(0)
  const [importMsg, setImportMsg] = useState<{ ok: boolean; message: string } | null>(null)

  useEffect(() => {
    warmUpVoices(() => force((n) => n + 1))
  }, [])

  const voiceOk = speechAvailable() && hasJapaneseVoice()

  return (
    <>
      <h2 className="section-title">Réglages 設定</h2>
      <p className="section-sub">
        Tout est stocké en local dans ton navigateur. Aucun compte, aucun serveur, aucune connexion requise
        après le premier chargement.
      </p>

      <h3 className="block-title">Affichage</h3>
      <div className="card-box" style={{ display: 'grid', gap: 14 }}>
        <label className="switch">
          <input
            type="checkbox"
            checked={settings.showRomaji}
            onChange={(e) => store.setSettings({ showRomaji: e.target.checked })}
          />
          Afficher le romaji
        </label>
        <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>
          Désactivé par défaut, et c'est volontaire : tu sais lire les kana, donc t'appuyer sur le romaji ne
          ferait que ralentir ta lecture. Active-le seulement en cas de doute sur une prononciation.
        </p>
      </div>

      <h3 className="block-title">Prononciation</h3>
      <div className="card-box" style={{ display: 'grid', gap: 14 }}>
        <label className="switch">
          <input
            type="checkbox"
            checked={settings.ttsEnabled}
            onChange={(e) => store.setSettings({ ttsEnabled: e.target.checked })}
          />
          Synthèse vocale japonaise
        </label>
        {!speechAvailable() ? (
          <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>
            Ton navigateur ne propose pas de synthèse vocale.
          </p>
        ) : voiceOk ? (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="btn sm" onClick={() => speak('こんばんは。これをお願いします。')}>
              ♪ Tester la voix
            </button>
            <span className="pill green">voix japonaise détectée</span>
          </div>
        ) : (
          <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>
            Aucune voix japonaise installée. Sur Windows : <b>Paramètres → Heure et langue → Langue et région
            → Ajouter une langue → 日本語</b>, puis cocher les fonctionnalités vocales. Redémarre ensuite le
            navigateur. Sans voix japonaise, les boutons ♪ resteront muets ou liront le texte avec un accent
            français.
          </p>
        )}
      </div>

      <h3 className="block-title">Rythme des révisions</h3>
      <div className="card-box" style={{ display: 'grid', gap: 16 }}>
        <div>
          <label className="switch">
            <input
              type="checkbox"
              checked={settings.followPlan}
              onChange={(e) => store.setSettings({ followPlan: e.target.checked })}
            />
            Suivre le plan sur 24 semaines
          </label>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 6 }}>
            Activé, les nouvelles cartes sont limitées aux thèmes ouverts par la semaine en cours — tu
            n'apprendras pas le vocabulaire de la pharmacie en août. Désactivé, tout le stock devient
            disponible et l'ordre suit uniquement la priorité : utile si tu veux avancer plus vite que le
            plan, ou préparer un thème précis avant l'heure.
          </p>
          {store.plan.poolExhausted && (
            <p className="pill accent" style={{ marginTop: 8 }}>
              Réserve de la semaine {store.plan.week} épuisée : tous les thèmes ont été réouverts.
            </p>
          )}
        </div>
        {DECKS.map((d) => (
          <div key={d.id}>
            <label style={{ fontSize: 13.5, fontWeight: 500 }}>
              Nouvelles cartes par jour — {d.label} : <b>{settings.newPerDay[d.id]}</b>
            </label>
            <input
              type="range"
              min={0}
              max={40}
              step={2}
              value={settings.newPerDay[d.id]}
              onChange={(e) =>
                store.setSettings({
                  newPerDay: { ...settings.newPerDay, [d.id]: Number(e.target.value) },
                })
              }
              style={{ width: '100%', marginTop: 8, accentColor: 'var(--green)' }}
            />
            <p className="muted" style={{ fontSize: 12.5, marginTop: 4 }}>
              {d.id === 'voyage'
                ? '12 par jour est un bon compromis : environ 15 minutes quotidiennes, et tu couvres le socle essentiel bien avant janvier. Au-delà de 25, la charge devient rapidement décourageante.'
                : 'Les kanji demandent plus d\'efforts par carte que le vocabulaire : 6 par jour est déjà un rythme soutenu. Mets 0 pour mettre la piste N5 en pause sans perdre ta progression.'}
            </p>
          </div>
        ))}
        <div>
          <label style={{ fontSize: 13.5, fontWeight: 500 }}>
            Plafond de révisions par jour : <b>{settings.dailyMax}</b>
          </label>
          <input
            type="range"
            min={30}
            max={300}
            step={10}
            value={settings.dailyMax}
            onChange={(e) => store.setSettings({ dailyMax: Number(e.target.value) })}
            style={{ width: '100%', marginTop: 8, accentColor: 'var(--green)' }}
          />
          <p className="muted" style={{ fontSize: 12.5, marginTop: 4 }}>
            Évite les journées à 300 cartes après une semaine d'absence. Le surplus est simplement reporté au
            lendemain.
          </p>
        </div>
      </div>

      <h3 className="block-title">Synchroniser entre appareils</h3>
      <div className="card-box">
        <p className="muted" style={{ fontSize: 13, marginBottom: 12 }}>
          La progression vit dans le stockage local du navigateur : <b>chaque appareil a la sienne</b>, il n'y
          a pas de synchronisation automatique. Le plus simple est de choisir un appareil principal (le
          téléphone, pour réviser dans les transports). Pour transférer, exporte d'un côté et importe de
          l'autre — la fusion garde toujours la carte la plus avancée des deux.
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="btn sm" onClick={store.exportState}>
            Exporter
          </button>
          <label className="btn sm" style={{ cursor: 'pointer' }}>
            Importer et fusionner
            <input
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const result = store.importState(await file.text())
                setImportMsg(result)
                e.target.value = ''
              }}
            />
          </label>
          {importMsg && (
            <span className={importMsg.ok ? 'pill green' : 'pill accent'}>{importMsg.message}</span>
          )}
        </div>
      </div>

      <h3 className="block-title">Archive locale</h3>
      <div className="card-box">
        {store.backup ? (
          <>
            <p className="muted" style={{ fontSize: 13, marginBottom: 12 }}>
              L'app archive automatiquement ton état une fois par jour, avant la première modification.
              Archive disponible : <b>{store.backup.savedAt}</b>, {store.backup.cardCount} cartes. Utile si
              tu as réinitialisé par erreur — mais elle vit dans le même navigateur, donc elle ne protège pas
              d'un vidage des données du site. Pour ça, exporte.
            </p>
            <button
              className="btn sm"
              onClick={() => setImportMsg(store.restoreBackup())}
            >
              Restaurer l'archive du {store.backup.savedAt}
            </button>
          </>
        ) : (
          <p className="muted" style={{ fontSize: 13, margin: 0 }}>
            Aucune archive pour l'instant. L'app en crée une automatiquement, une fois par jour, dès que tu
            commences à réviser.
          </p>
        )}
      </div>

      <h3 className="block-title">Réinitialiser</h3>
      <div className="card-box">
        <p className="muted" style={{ fontSize: 13, marginBottom: 12 }}>
          Efface définitivement toutes les cartes acquises, la série de jours et les fiches cochées. Exporte
          d'abord si tu as le moindre doute.
        </p>
        <button className="btn sm" onClick={store.reset}>
          Tout réinitialiser
        </button>
      </div>
    </>
  )
}
