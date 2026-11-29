import { KANJI_INDEX, isKanji } from '../data/n5-kanji'
import { readingsInWord, toHiragana } from '../lib/furigana'
import { Furigana } from './Furigana'

/**
 * Explique un mot japonais : la lecture de chaque kanji EN CONTEXTE, affichée
 * en furigana au-dessus du mot, puis le sens de chaque caractère.
 *
 * La première version listait par caractère toutes les lectures possibles, ce
 * qui laissait entière la seule question qui compte — laquelle s'applique ici.
 */
export function KanjiGloss({ jp, kana }: { jp: string; kana: string }) {
  const found = readingsInWord(jp, kana)

  // Un même caractère répété avec la même lecture n'a pas à être expliqué deux fois.
  const seen = new Set<string>()
  const rows = found.filter((r) => {
    const key = `${r.char}:${r.reading ?? ''}`
    if (seen.has(key) || !KANJI_INDEX.has(r.char)) return false
    seen.add(key)
    return true
  })

  // Les caractères déjà couverts par une lecture de groupe ne sont pas
  // « hors programme » : 丈夫 est expliqué par la ligne 大丈夫.
  const covered = new Set<string>()
  for (const r of rows) {
    covered.add(r.char)
    if (r.group) for (const c of r.group) covered.add(c)
  }
  const unknown = [
    ...new Set([...jp].filter((c) => isKanji(c) && !KANJI_INDEX.has(c) && !covered.has(c))),
  ]

  if (rows.length === 0 && unknown.length === 0) return null

  // L'explication d'usage n'est affichée que sur les mots courts : au-delà,
  // elle noierait la carte au lieu de l'éclairer.
  const showNotes = rows.length <= 2

  /**
   * Les furigana ne servent que là où la ligne par caractère ne suffit pas :
   * plusieurs kanji, ou une lecture de groupe non répartissable (日本語 → にほんご).
   * Sur un mot à un seul kanji, la pastille dit déjà tout et la ligne du haut
   * ne serait qu'une redite.
   */
  const showFuri = rows.length > 1 || rows.some((r) => r.grouped)

  return (
    <div className="gloss">
      {showFuri && (
        <div className="gloss-furi">
          <Furigana jp={jp} kana={kana} />
        </div>
      )}

      {rows.map((r) => {
        const k = KANJI_INDEX.get(r.char)!
        // Inutile de répéter en « aussi » la lecture déjà affichée en contexte.
        const others = [...k.on, ...k.kun].filter(
          (x) => !r.reading || toHiragana(x) !== toHiragana(r.reading),
        )
        return (
          <div key={`${r.char}:${r.reading ?? ''}`} className="gloss-row">
            <span className="gloss-char jp">{r.char}</span>
            <span className="gloss-body">
              {/* Lecture propre à ce caractère. Une lecture de groupe n'est pas
                  répétée ici : elle figure déjà au-dessus du mot. */}
              {r.reading && !r.grouped && (
                <span className="gloss-reading jp" title="prononciation dans ce mot">
                  {r.reading}
                </span>
              )}
              <b>{k.meaning}</b>
              {others.length > 0 && <span className="faint jp"> · aussi {others.join('・')}</span>}
              {!k.n5 && <span className="gloss-tag">hors N5</span>}
              {showNotes && (k.usage ?? k.note) && (
                <span className="gloss-note">{k.usage ?? k.note}</span>
              )}
            </span>
          </div>
        )
      })}
      {unknown.length > 0 && (
        <div className="gloss-row">
          <span className="gloss-char jp">{unknown.join('')}</span>
          <span className="gloss-body faint">hors programme N5</span>
        </div>
      )}
    </div>
  )
}
