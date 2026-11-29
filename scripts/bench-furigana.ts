/**
 * Coût de la glose, mesuré parce que la liste de vocabulaire en affiche
 * une par ligne : 474 entrées d'un coup. Un alignement par retour sur trace
 * peut être exponentiel dans le pire cas, mieux vaut le vérifier que le croire.
 */
import { VOCAB } from '../src/data/cards'
import { alignFurigana, readingsInWord, splitGroup } from '../src/lib/furigana'

const t0 = performance.now()
let produced = 0
for (const v of VOCAB) {
  produced += readingsInWord(v.jp, v.kana).length
  const a = alignFurigana(v.jp, v.kana)
  if (a) for (const s of a) if (s.isKanji && s.reading) splitGroup(s.text, s.reading)
}
const dt = performance.now() - t0
console.log(
  `${VOCAB.length} entrées glosées en ${dt.toFixed(1)} ms ` +
    `(${(dt / VOCAB.length).toFixed(3)} ms/entrée, ${produced} lectures)`,
)

const worst = VOCAB.reduce((a, b) => (b.jp.length > a.jp.length ? b : a))
const t1 = performance.now()
for (let i = 0; i < 2000; i++) readingsInWord(worst.jp, worst.kana)
console.log(`pire cas « ${worst.jp} » : ${((performance.now() - t1) / 2000).toFixed(3)} ms/appel`)
