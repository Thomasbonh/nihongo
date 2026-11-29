import { KANJI_INDEX } from '../data/n5-kanji'
import { readingsInWord } from '../lib/furigana'
import { SpeakButton } from './SpeakButton'

/**
 * Dos d'une carte de kanji. Un caractère seul n'a pas de prononciation unique :
 * on montre donc les lectures ET des mots réels, parce que c'est dans les mots
 * qu'un kanji se prononce et prend son sens.
 */
export function KanjiCardBack({ char, tts }: { char: string; tts: boolean }) {
  const k = KANJI_INDEX.get(char)
  if (!k) return null

  return (
    <div className="kcard">
      <div className="kcard-meaning">{k.meaning}</div>

      <div className="kcard-readings">
        {k.on.length > 0 && (
          <div className="kcard-reading">
            <span className="kcard-tag">ON</span>
            <span className="jp">{k.on.join('・')}</span>
            <span className="kcard-hint">dans les mots composés</span>
          </div>
        )}
        {k.kun.length > 0 && (
          <div className="kcard-reading">
            <span className="kcard-tag">KUN</span>
            <span className="jp">{k.kun.join('・')}</span>
            <span className="kcard-hint">seul ou avec des kana</span>
          </div>
        )}
      </div>

      <div className="kcard-examples">
        {k.examples.map((e) => {
          // Quelle lecture ce caractère prend-il dans cet exemple précis ?
          const here = readingsInWord(e.jp, e.kana).find((r) => r.char === char)
          return (
            <div key={e.jp} className="kcard-ex">
              <span className="jp kcard-ex-jp">{e.jp}</span>
              {here?.reading && !here.grouped && (
                <span className="gloss-reading jp">{here.reading}</span>
              )}
              <span className="jp kcard-ex-kana">{e.kana}</span>
              <span className="kcard-ex-fr">{e.fr}</span>
              <SpeakButton text={e.kana} enabled={tts} />
            </div>
          )
        })}
      </div>

      {k.usage && (
        <div className="kcard-usage">
          <b>Où tu le rencontres — </b>
          {k.usage}
        </div>
      )}

      {k.note && <div className="kcard-note">{k.note}</div>}

      <div className="kcard-lesson faint">
        {k.n5 ? `Leçon ${k.lessonOrder} · ${k.lesson}` : `Hors N5 · ${k.lesson}`}
      </div>
    </div>
  )
}
