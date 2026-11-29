/**
 * Synthèse vocale japonaise via l'API navigateur. Aucune clé, aucun réseau.
 * Qualité variable selon l'OS : sur Windows, installer la voix japonaise
 * (Paramètres > Heure et langue > Langue > Ajouter le japonais) améliore nettement le rendu.
 */

let cachedVoice: SpeechSynthesisVoice | null | undefined
let warmed = false

function pickVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice !== undefined) return cachedVoice
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    cachedVoice = null
    return null
  }
  const voices = window.speechSynthesis.getVoices()
  if (voices.length === 0) return null // pas encore chargées, on retentera
  const ja = voices.filter((v) => v.lang === 'ja-JP' || v.lang.startsWith('ja'))
  if (ja.length === 0) {
    cachedVoice = null
    return null
  }
  // Les voix "Online"/"Neural" sonnent nettement mieux quand elles existent.
  const preferred =
    ja.find((v) => /neural|online|natural/i.test(v.name)) ??
    ja.find((v) => v.localService) ??
    ja[0]
  cachedVoice = preferred
  return preferred
}

export function speechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function hasJapaneseVoice(): boolean {
  return pickVoice() !== null
}

/** Certains navigateurs ne peuplent getVoices() qu'après un premier événement. */
export function warmUpVoices(onReady?: () => void): void {
  if (!speechAvailable() || warmed) return
  warmed = true
  const synth = window.speechSynthesis
  const handler = () => {
    cachedVoice = undefined
    pickVoice()
    onReady?.()
  }
  synth.addEventListener('voiceschanged', handler)
  synth.getVoices()
}

export function speak(text: string, rate = 0.85): void {
  if (!speechAvailable() || !text) return
  const synth = window.speechSynthesis
  synth.cancel()
  const utter = new SpeechSynthesisUtterance(stripAnnotations(text))
  const voice = pickVoice()
  if (voice) utter.voice = voice
  utter.lang = 'ja-JP'
  utter.rate = rate
  utter.pitch = 1
  synth.speak(utter)
}

export function stopSpeaking(): void {
  if (speechAvailable()) window.speechSynthesis.cancel()
}

/**
 * Prononce un texte et attend la fin réelle de l'énoncé.
 *
 * `onend` n'est pas fiable partout — certains navigateurs ne l'émettent jamais
 * après un `cancel()`, ce qui figerait une séquence de shadowing. D'où le
 * garde-temps proportionnel à la longueur, qui garantit la progression.
 */
export function speakAsync(text: string, rate = 0.85): Promise<void> {
  if (!speechAvailable() || !text) return Promise.resolve()
  const clean = stripAnnotations(text)
  return new Promise((resolve) => {
    const synth = window.speechSynthesis
    synth.cancel()
    const utter = new SpeechSynthesisUtterance(clean)
    const voice = pickVoice()
    if (voice) utter.voice = voice
    utter.lang = 'ja-JP'
    utter.rate = rate
    let settled = false
    const done = () => {
      if (settled) return
      settled = true
      clearTimeout(guard)
      resolve()
    }
    // ~190 ms par caractère à vitesse 0,85, plus une marge fixe.
    const guard = setTimeout(done, 1200 + clean.length * 220)
    utter.onend = done
    utter.onerror = done
    synth.speak(utter)
  })
}

export function wait(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

/** Retire ce qui ne doit pas être prononcé : tildes de gabarit, parenthèses, alternatives. */
function stripAnnotations(text: string): string {
  return text
    .replace(/[〜~]/g, '')
    .replace(/\s*\/\s*.*$/, '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .trim()
}
