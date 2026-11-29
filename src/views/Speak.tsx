import { useEffect, useRef, useState } from 'react'
import { DIALOGUES } from '../data/dialogues'
import { THEMES } from '../data/types'
import { speakAsync, stopSpeaking, wait } from '../lib/speech'
import { SpeakButton } from '../components/SpeakButton'
import type { Store } from '../lib/useStore'

interface Props {
  store: Store
}

/** Étape en cours du shadowing, pour piloter l'affichage. */
type ShadowStep = { index: number; phase: 'ecoute' | 'repete' | 'confirme' } | null

export function Speak({ store }: Props) {
  const [openId, setOpenId] = useState(DIALOGUES[0].id)
  const [hideFr, setHideFr] = useState(false)
  const [hideJp, setHideJp] = useState(false)
  const [step, setStep] = useState<ShadowStep>(null)
  const [onlyMine, setOnlyMine] = useState(true)
  const running = useRef(false)
  const tts = store.state.settings.ttsEnabled
  const dialogue = DIALOGUES.find((d) => d.id === openId)!
  const done = store.state.doneDialogues.includes(dialogue.id)

  // Quitter la vue ou changer de dialogue doit couper le son en cours.
  useEffect(() => {
    return () => {
      running.current = false
      stopSpeaking()
    }
  }, [])

  const stopShadow = () => {
    running.current = false
    stopSpeaking()
    setStep(null)
  }

  const playAll = async () => {
    stopShadow()
    running.current = true
    for (const [i, line] of dialogue.lines.entries()) {
      if (!running.current) return
      setStep({ index: i, phase: 'ecoute' })
      await speakAsync(line.kana)
    }
    if (running.current) setStep(null)
    running.current = false
  }

  /**
   * Shadowing : écouter, répéter à voix haute pendant une pause calibrée, puis
   * réentendre le modèle pour se corriger. C'est la répétition à voix haute qui
   * construit la fluidité — lire en silence ne la construit pas.
   */
  const shadow = async () => {
    stopShadow()
    running.current = true
    const lines = dialogue.lines
      .map((line, index) => ({ line, index }))
      .filter(({ line }) => !onlyMine || line.who === 'toi')

    for (const { line, index } of lines) {
      if (!running.current) return
      setStep({ index, phase: 'ecoute' })
      await speakAsync(line.kana)
      if (!running.current) return

      // Pause pour répéter : la longueur de l'énoncé, avec une marge de réaction.
      setStep({ index, phase: 'repete' })
      await wait(900 + line.kana.length * 210)
      if (!running.current) return

      setStep({ index, phase: 'confirme' })
      await speakAsync(line.kana)
      if (!running.current) return
      await wait(350)
    }
    if (running.current) setStep(null)
    running.current = false
  }

  return (
    <>
      <h2 className="section-title">Converser 会話</h2>
      <p className="section-sub">
        Quatorze situations réelles. Les répliques marquées <b>toi</b> sont à savoir produire ; celles marquées{' '}
        <b>eux</b> sont à savoir reconnaître à l'oreille — c'est le personnel qui les dira, souvent vite et en
        langage ultra-poli.
      </p>

      <div className="toolbar">
        {DIALOGUES.map((d) => (
          <button
            key={d.id}
            className="chip"
            aria-pressed={d.id === openId}
            onClick={() => {
              setOpenId(d.id)
              stopSpeaking()
            }}
          >
            {THEMES[d.theme].icon} {d.title}
            {store.state.doneDialogues.includes(d.id) && ' ✓'}
          </button>
        ))}
      </div>

      <div className="card-box" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap' }}>
          <strong className="jp" style={{ fontSize: 17 }}>
            {dialogue.title}
          </strong>
          <span className="pill">{THEMES[dialogue.theme].label}</span>
          {dialogue.priority === 1 && <span className="pill accent">essentiel</span>}
        </div>
        <p className="muted" style={{ fontSize: 13, marginTop: 5 }}>
          {dialogue.situation}
        </p>
        {dialogue.keyPhrases && (
          <p style={{ fontSize: 12.5, marginTop: 8 }} className="muted">
            À retenir :{' '}
            {dialogue.keyPhrases.map((p, i) => (
              <span key={p}>
                {i > 0 && ' · '}
                <span className="jp" style={{ fontSize: 14 }}>
                  {p}
                </span>
              </span>
            ))}
          </p>
        )}
        <div style={{ display: 'flex', gap: 7, marginTop: 13, flexWrap: 'wrap' }}>
          {step ? (
            <button className="btn sm primary" onClick={stopShadow}>
              ■ Arrêter
            </button>
          ) : (
            <>
              <button className="btn sm" onClick={shadow} disabled={!tts}>
                ⟳ Shadowing
              </button>
              <button className="btn sm" onClick={playAll} disabled={!tts}>
                ♪ Écouter le dialogue
              </button>
            </>
          )}
          <button className="btn sm" onClick={() => setHideFr((v) => !v)}>
            {hideFr ? 'Afficher le français' : 'Masquer le français'}
          </button>
          <button className="btn sm" onClick={() => setHideJp((v) => !v)}>
            {hideJp ? 'Afficher le japonais' : 'Masquer le japonais'}
          </button>
          <button
            className={done ? 'btn sm primary' : 'btn sm'}
            onClick={() => store.toggleDialogue(dialogue.id)}
          >
            {done ? '✓ Travaillé' : 'Marquer comme travaillé'}
          </button>
        </div>
        <label className="switch" style={{ marginTop: 11 }}>
          <input
            type="checkbox"
            checked={onlyMine}
            onChange={(e) => {
              stopShadow()
              setOnlyMine(e.target.checked)
            }}
          />
          Shadowing : seulement mes répliques
        </label>
        {step && (
          <div className={`shadow-hud ${step.phase}`}>
            {step.phase === 'ecoute' && 'Écoute…'}
            {step.phase === 'repete' && 'À toi — répète à voix haute'}
            {step.phase === 'confirme' && 'Compare'}
          </div>
        )}
      </div>

      <div>
        {dialogue.lines.map((line, i) => (
          <div
            key={i}
            className={`line ${line.who}${step?.index === i ? ' active' : ''}`}
            ref={
              step?.index === i
                ? (el) => el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
                : undefined
            }
          >
            <div className="who">{line.who === 'toi' ? 'toi' : 'eux'}</div>
            <div className="bubble">
              {!hideJp && <div className="b-jp">{line.jp}</div>}
              {!hideJp && line.kana !== line.jp && <div className="b-kana">{line.kana}</div>}
              {store.state.settings.showRomaji && !hideJp && <div className="b-romaji">{line.romaji}</div>}
              {hideJp && (
                <div className="b-jp faint" style={{ fontStyle: 'italic', fontSize: 14 }}>
                  — à toi de le dire —
                </div>
              )}
              {step?.index === i && step.phase === 'repete' && (
                <div className="b-repeat">🗣 à voix haute, maintenant</div>
              )}
              {!hideFr && <div className="b-fr">{line.fr}</div>}
              {line.note && <div className="b-note">{line.note}</div>}
            </div>
            <SpeakButton text={line.kana} enabled={tts} />
          </div>
        ))}
      </div>

      <div className="notice" style={{ marginTop: 20 }}>
        <b>Méthode qui marche :</b> écoute le dialogue entier deux fois sans lire. Puis masque le japonais et
        essaie de produire les répliques « toi » à partir du français. C'est inconfortable au début — c'est
        exactement l'exercice qui débloque l'oral.
      </div>
    </>
  )
}
