import { alignFurigana, splitGroup } from '../lib/furigana'

/**
 * Affiche un mot ou une phrase avec les lectures au-dessus des kanji, comme
 * dans n'importe quel support japonais destiné aux apprenants.
 *
 * C'est la seule présentation qui réponde d'un coup d'œil à « quelle lecture
 * ici ? » : une liste de lectures possibles par caractère ne le dit pas, et
 * répéter la lecture d'un groupe sur chaque caractère embrouille davantage.
 */
export function Furigana({ jp, kana }: { jp: string; kana: string }) {
  const segments = alignFurigana(jp, kana)

  // Sans alignement fiable, on montre le mot nu plutôt qu'une lecture devinée.
  if (!segments) return <span className="jp">{jp}</span>

  return (
    <span className="jp furi">
      {segments.map((seg, i) => {
        if (!seg.isKanji || !seg.reading) return <span key={i}>{seg.text}</span>

        // Annotation la plus fine possible : par caractère quand la lecture du
        // groupe se répartit, sinon sur le groupe entier (熟字訓 comme 日本語).
        const chars = [...seg.text]
        const split = chars.length > 1 ? splitGroup(seg.text, seg.reading) : null
        if (split) {
          return (
            <span key={i}>
              {chars.map((ch, k) => (
                <ruby key={k}>
                  {ch}
                  <rt>{split[k]}</rt>
                </ruby>
              ))}
            </span>
          )
        }
        return (
          <ruby key={i}>
            {seg.text}
            <rt>{seg.reading}</rt>
          </ruby>
        )
      })}
    </span>
  )
}
