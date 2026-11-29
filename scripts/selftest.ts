/**
 * Tests des deux modules purs où une erreur est invisible mais coûteuse :
 * la lecture des nombres (on apprendrait une prononciation fausse) et
 * l'ordonnanceur de révision (un décalage corrompt des mois de travail).
 *
 * Usage : npm test
 */
import assert from 'node:assert/strict'
import { minutesToKana, numberToKana, priceToKana, timeToKana } from '../src/lib/numbers'
import { addDays, daysBetween, isLeech, newCardState, review, todayISO } from '../src/lib/srs'
import { alignFurigana, readingsInWord } from '../src/lib/furigana'
import { estimateMinutes, updatePace } from '../src/lib/storage'

let passed = 0
function check(label: string, fn: () => void) {
  try {
    fn()
    passed++
  } catch (err) {
    console.error(`✗ ${label}`)
    throw err
  }
}

// ── Nombres : on cible les irrégularités, pas les cas faciles ──
check('unités et dizaines', () => {
  assert.equal(numberToKana(1), 'いち')
  assert.equal(numberToKana(4), 'よん')
  assert.equal(numberToKana(7), 'なな')
  assert.equal(numberToKana(10), 'じゅう')
  assert.equal(numberToKana(11), 'じゅういち')
  assert.equal(numberToKana(20), 'にじゅう')
  assert.equal(numberToKana(35), 'さんじゅうご')
  assert.equal(numberToKana(99), 'きゅうじゅうきゅう')
})

check('centaines irrégulières (300, 600, 800)', () => {
  assert.equal(numberToKana(100), 'ひゃく')
  assert.equal(numberToKana(300), 'さんびゃく')
  assert.equal(numberToKana(600), 'ろっぴゃく')
  assert.equal(numberToKana(800), 'はっぴゃく')
  assert.equal(numberToKana(480), 'よんひゃくはちじゅう')
})

check('milliers irréguliers (3 000, 8 000)', () => {
  assert.equal(numberToKana(1000), 'せん')
  assert.equal(numberToKana(3000), 'さんぜん')
  assert.equal(numberToKana(8000), 'はっせん')
  assert.equal(numberToKana(1500), 'せんごひゃく')
})

check('tranches de 10 000 : 10 000 se dit いちまん', () => {
  assert.equal(numberToKana(10000), 'いちまん')
  assert.equal(numberToKana(30000), 'さんまん')
  assert.equal(numberToKana(13320), 'いちまんさんぜんさんびゃくにじゅう')
  assert.equal(priceToKana(1250), 'せんにひゃくごじゅうえん')
})

check('minutes : alternance ふん / ぷん', () => {
  assert.equal(minutesToKana(1), 'いっぷん')
  assert.equal(minutesToKana(2), 'にふん')
  assert.equal(minutesToKana(3), 'さんぷん')
  assert.equal(minutesToKana(5), 'ごふん')
  assert.equal(minutesToKana(6), 'ろっぷん')
  assert.equal(minutesToKana(8), 'はっぷん')
  assert.equal(minutesToKana(10), 'じゅっぷん')
  assert.equal(minutesToKana(15), 'じゅうごふん')
  assert.equal(minutesToKana(20), 'にじゅっぷん')
  assert.equal(minutesToKana(45), 'よんじゅうごふん')
})

check('heures irrégulières : 4時 よじ, 7時 しちじ, 9時 くじ', () => {
  assert.equal(timeToKana(4, 0), 'よじ')
  assert.equal(timeToKana(7, 0), 'しちじ')
  assert.equal(timeToKana(9, 0), 'くじ')
  assert.equal(timeToKana(10, 3), 'じゅうじさんぷん')
  assert.equal(timeToKana(2, 30), 'にじはん', '半 doit être utilisé pour 30 minutes')
})

// ── Dates ──
check('arithmétique des dates', () => {
  assert.equal(addDays('2026-08-03', 1), '2026-08-04')
  assert.equal(addDays('2026-08-31', 1), '2026-09-01', 'passage de mois')
  assert.equal(addDays('2026-12-31', 1), '2027-01-01', 'passage d\'année')
  assert.equal(daysBetween('2026-07-30', '2027-01-15'), 169)
  assert.equal(daysBetween('2026-08-03', '2026-08-03'), 0)
})

// ── Ordonnanceur ──
const T = '2026-08-03'

check('une nouvelle carte notée « Bien » revient le lendemain', () => {
  const s = review(newCardState(), 'bien', T)
  assert.equal(s.due, '2026-08-04')
  assert.equal(s.reps, 1)
})

check('« Encore » remet la carte dans la journée et compte un échec', () => {
  const s = review(newCardState(), 'encore', T)
  assert.equal(s.due, T)
  assert.equal(s.lapses, 1)
  assert.equal(s.step, 0)
})

check('« Facile » fait sortir directement de l\'apprentissage', () => {
  const s = review(newCardState(), 'facile', T)
  assert.equal(s.interval, 5)
  assert.equal(s.due, '2026-08-08')
})

check('les paliers d\'apprentissage se franchissent puis s\'espacent', () => {
  let s = newCardState()
  s = review(s, 'bien', T) // palier 1 → +1 j
  assert.equal(s.interval, 0, 'encore en apprentissage')
  s = review(s, 'bien', '2026-08-04') // palier 2 → +3 j
  s = review(s, 'bien', '2026-08-07') // sortie → intervalle réel
  assert.equal(s.interval, 3)
  assert.ok(s.step >= 3, 'la carte a quitté l\'apprentissage')
})

check('en révision espacée, « Bien » multiplie l\'intervalle par la facilité', () => {
  const s = { ease: 2.3, interval: 10, due: T, reps: 5, lapses: 0, step: 3 }
  const next = review(s, 'bien', T)
  assert.equal(next.interval, 23) // round(10 × 2.3)
  assert.equal(next.due, '2026-08-26')
})

check('un échec en révision espacée ramène la carte au jour même', () => {
  const s = { ease: 2.3, interval: 40, due: T, reps: 9, lapses: 0, step: 3 }
  const next = review(s, 'encore', T)
  assert.equal(next.interval, 0)
  assert.equal(next.due, T)
  assert.equal(next.lapses, 1)
  assert.ok(next.ease < 2.3, 'la facilité doit baisser')
})

check('la facilité reste bornée', () => {
  let s = { ease: 1.3, interval: 5, due: T, reps: 3, lapses: 4, step: 3 }
  for (let i = 0; i < 10; i++) s = review(s, 'encore', T)
  assert.ok(s.ease >= 1.3, 'plancher de facilité')
  let e = { ease: 2.8, interval: 5, due: T, reps: 3, lapses: 0, step: 3 }
  for (let i = 0; i < 10; i++) e = review(e, 'facile', todayISO())
  assert.ok(e.ease <= 2.8, 'plafond de facilité')
})

check('l\'intervalle ne descend jamais sous 1 jour en révision espacée', () => {
  const s = { ease: 1.3, interval: 1, due: T, reps: 4, lapses: 3, step: 3 }
  assert.ok(review(s, 'difficile', T).interval >= 1)
  assert.ok(review(s, 'bien', T).interval >= 1)
})

// ── Résistance aux séances expédiées ──
const mature = () => ({ ease: 2.3, interval: 20, due: T, reps: 8, lapses: 0, step: 3 })

check('une note « Bien » crédible promeut normalement', () => {
  const s = review(mature(), 'bien', T, { trusted: true })
  assert.equal(s.interval, 46) // 20 × 2.3
})

check('une note « Bien » expédiée ne promeut que faiblement', () => {
  const s = review(mature(), 'bien', T, { trusted: false })
  assert.equal(s.interval, 26, '20 × 1.3 au lieu de 20 × 2.3')
  assert.ok(s.interval > 20, 'la carte continue de mûrir : pas de punition')
})

check('une note « Facile » expédiée ne gonfle pas la facilité', () => {
  const s = review(mature(), 'facile', T, { trusted: false })
  assert.equal(s.ease, 2.3, 'la facilité reste inchangée')
  assert.equal(s.interval, 26)
  const honnete = review(mature(), 'facile', T, { trusted: true })
  assert.ok(honnete.ease > 2.3 && honnete.interval > s.interval)
})

check('une mauvaise note reste crédible même donnée vite', () => {
  const rapide = review(mature(), 'encore', T, { trusted: false })
  const lente = review(mature(), 'encore', T, { trusted: true })
  assert.deepEqual(rapide, lente, 'savoir vite qu\'on ne sait pas est une vraie information')
})

check('« Difficile » n\'est pas affecté par la vitesse', () => {
  assert.deepEqual(
    review(mature(), 'difficile', T, { trusted: false }),
    review(mature(), 'difficile', T, { trusted: true }),
  )
})

check('un « Facile » expédié ne diplôme pas une carte neuve', () => {
  const s = review(newCardState(), 'facile', T, { trusted: false })
  assert.equal(s.interval, 0, 'reste en apprentissage')
  const honnete = review(newCardState(), 'facile', T, { trusted: true })
  assert.equal(honnete.interval, 5)
})

check('spammer dix fois de suite ne fait pas exploser l\'échéance', () => {
  let s = mature()
  for (let i = 0; i < 10; i++) s = review(s, 'facile', s.due, { trusted: false })
  // Sans garde-fou, dix « Facile » enchaînés dépassaient largement dix ans.
  assert.ok(s.interval < 400, `intervalle contenu (${s.interval} j)`)
  assert.equal(s.ease, 2.3, 'facilité intacte')
})

// ── Cartes récalcitrantes ──
check('au-delà de 8 oublis, la carte cesse de revenir chaque jour', () => {
  const leech = { ease: 1.3, interval: 1, due: T, reps: 30, lapses: 9, step: 3 }
  assert.ok(isLeech(leech))
  const s = review(leech, 'bien', T)
  assert.ok(s.interval >= 4, `plancher appliqué (${s.interval} j)`)
})

check('une carte saine n\'est pas marquée récalcitrante', () => {
  assert.equal(isLeech(newCardState()), false)
  assert.equal(isLeech({ ease: 2.3, interval: 10, due: T, reps: 5, lapses: 3, step: 3 }), false)
})

check('« Encore » sur une carte récalcitrante la ramène bien au jour même', () => {
  const leech = { ease: 1.3, interval: 8, due: T, reps: 30, lapses: 9, step: 3 }
  const s = review(leech, 'encore', T)
  assert.equal(s.due, T, 'le plancher ne doit pas court-circuiter un échec')
  assert.equal(s.interval, 0)
})

// ── Lecture contextuelle des kanji ──
const lectures = (jp: string, kana: string) =>
  readingsInWord(jp, kana).map((r) => `${r.char}=${r.reading ?? '?'}${r.grouped ? '*' : ''}`)

check('lecture d\'un kanji dans un verbe conjugué', () => {
  assert.deepEqual(lectures('話してください', 'はなしてください'), ['話=はな'])
  assert.deepEqual(lectures('ゆっくり話してください', 'ゆっくりはなしてください'), ['話=はな'])
  assert.deepEqual(lectures('分かりました', 'わかりました'), ['分=わ'])
  assert.deepEqual(lectures('書いてください', 'かいてください'), ['書=か'])
})

check('découpage d\'un composé en lectures ON', () => {
  assert.deepEqual(lectures('牛丼', 'ぎゅうどん'), ['牛=ぎゅう', '丼=どん'])
  assert.deepEqual(lectures('味噌汁', 'みそしる'), ['味=み', '噌=そ', '汁=しる'])
  assert.deepEqual(lectures('電車', 'でんしゃ'), ['電=でん', '車=しゃ'])
})

check('gémination et sonorisation en composition', () => {
  assert.deepEqual(lectures('学校', 'がっこう'), ['学=がっ', '校=こう'])
  assert.deepEqual(lectures('三百', 'さんびゃく'), ['三=さん', '百=びゃく'])
  assert.deepEqual(lectures('出口', 'でぐち'), ['出=で', '口=ぐち'])
  assert.deepEqual(lectures('一本', 'いっぽん'), ['一=いっ', '本=ぽん'])
})

check('une lecture irrégulière est présentée en bloc, jamais inventée', () => {
  // 一人 = ひとり ne se répartit pas : 人 n'est pas lu « り ».
  const r = readingsInWord('一人', 'ひとり')
  assert.ok(r.every((x) => x.grouped), 'marqué comme groupé')
  assert.equal(r[0].group, '一人')
  assert.equal(r[0].reading, 'ひとり')
})

check('un kanji hors dictionnaire n\'empêche pas la lecture du groupe', () => {
  // 丈 n\'est ni N5 ni dans la liste complémentaire.
  const r = readingsInWord('大丈夫です', 'だいじょうぶです')
  assert.equal(r.length, 3)
  assert.ok(r.every((x) => x.grouped && x.reading === 'だいじょうぶ'))
})

check('les kana du mot servent d\'ancrage, préfixe honorifique compris', () => {
  assert.deepEqual(lectures('お願いします', 'おねがいします'), ['願=ねが'])
  assert.deepEqual(lectures('お茶', 'おちゃ'), ['茶=ちゃ'])
})

check('un désaccord écriture / lecture ne produit aucune lecture', () => {
  assert.equal(alignFurigana('話してください', 'ぜんぜんちがう'), null)
  assert.equal(alignFurigana('何', 'なに / なん'), null, 'lectures alternatives écartées')
  // Aucune lecture n'est jamais fabriquée : on retombe sur les kanji nus.
  assert.deepEqual(lectures('話してください', 'ぜんぜんちがう'), ['話=?'])
})

check('le kana d\'ancrage peut aussi figurer dans la lecture du kanji', () => {
  // Une recherche gloutonne plaçait l'ancre つ sur le つ de いつ, puis butait.
  assert.deepEqual(lectures('五つ', 'いつつ'), ['五=いつ'])
  assert.deepEqual(lectures('聞きます', 'ききます'), ['聞=き'])
  assert.deepEqual(lectures('言います', 'いいます'), ['言=い'])
  assert.deepEqual(lectures('痛い', 'いたい'), ['痛=いた'])
})

check('々 appartient au groupe de kanji, ce n\'est pas un ancrage', () => {
  assert.deepEqual(lectures('時々', 'ときどき'), ['時=ときどき*', '々=ときどき*'])
  assert.deepEqual(lectures('別々に', 'べつべつに'), ['別=べつべつ*', '々=べつべつ*'])
})

check('phrases complètes à plusieurs groupes', () => {
  assert.deepEqual(lectures('電車で行きます', 'でんしゃでいきます'), [
    '電=でん', '車=しゃ', '行=い',
  ])
  assert.deepEqual(lectures('頭が痛いです', 'あたまがいたいです'), ['頭=あたま', '痛=いた'])
  // 試 et 着 ne figurent dans aucun des deux dictionnaires : la lecture du
  // groupe est correctement attribuée sans être répartie au hasard.
  assert.deepEqual(lectures('試着してもいいですか', 'しちゃくしてもいいですか'), [
    '試=しちゃく*', '着=しちゃく*',
  ])
})

check('le retour sur trace départage deux ancrages candidats', () => {
  // じ apparaît deux fois : dans la lecture de 人 (じん) puis dans じゃ. Le
  // premier essai ne consomme pas toute la lecture, le second réussit — d'où
  // にほんじん pour le groupe. La répartition par caractère décline ensuite,
  // car 日 est répertorié にち et non に : mieux vaut grouper que deviner.
  assert.deepEqual(lectures('日本人じゃありません', 'にほんじんじゃありません'), [
    '日=にほんじん*', '本=にほんじん*', '人=にほんじん*',
  ])
})

check('un mot sans kanji ne produit rien', () => {
  assert.deepEqual(readingsInWord('ありがとう', 'ありがとう'), [])
  assert.deepEqual(readingsInWord('コーヒー', 'コーヒー'), [])
})

// ── Estimation de durée ──
check('l\'allure se lisse et reste bornée', () => {
  assert.equal(updatePace(null, 5000), 5000, 'premier échantillon adopté tel quel')
  // Une interruption de dix minutes ne doit pas ruiner l'estimation.
  assert.ok(updatePace(5000, 600000) < 9000, 'échantillon aberrant écrêté puis lissé')
  // Un clic instantané ne doit pas faire croire à une séance éclair.
  assert.ok(updatePace(5000, 50) >= 4000)
  let p = 5000
  for (let i = 0; i < 40; i++) p = updatePace(p, 8000)
  assert.ok(p > 7500 && p <= 8000, `converge vers la vraie allure (${p})`)
})

check('la durée annoncée est honnête et sans fausse précision', () => {
  assert.equal(estimateMinutes(0, 6000), null, 'rien à faire, rien à annoncer')
  assert.equal(estimateMinutes(-3, 6000), null)
  assert.equal(estimateMinutes(10, 6000), 1)
  assert.equal(estimateMinutes(30, 6000), 3)
  assert.equal(estimateMinutes(1, 6000), 1, 'jamais moins d\'une minute affichée')
  // Sans mesure, on retombe sur une allure prudente plutôt que sur rien.
  assert.equal(estimateMinutes(20, null), 2)
})

console.log(`${passed} groupes de tests réussis.`)
