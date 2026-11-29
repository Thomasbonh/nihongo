import { speak } from '../lib/speech'

interface Props {
  text: string
  enabled: boolean
  title?: string
}

export function SpeakButton({ text, enabled, title = 'Écouter' }: Props) {
  if (!enabled) return null
  return (
    <button
      className="speak-btn"
      title={title}
      aria-label={title}
      onClick={(e) => {
        e.stopPropagation()
        e.preventDefault()
        speak(text)
      }}
    >
      ♪
    </button>
  )
}
