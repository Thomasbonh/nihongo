/**
 * Les kanji du niveau N5, regroupés en leçons progressives.
 *
 * Note honnête : le JLPT ne publie plus de liste officielle depuis 2010. Ce qui suit
 * est la liste consensuelle utilisée par tous les manuels (~104 caractères), ordonnée
 * ici par familles de sens plutôt que par fréquence brute — on retient mieux 月火水木金土
 * ensemble que dispersés.
 *
 * Convention : lectures ON en katakana, lectures KUN en hiragana. C'est la convention
 * des dictionnaires japonais, autant s'y habituer tout de suite.
 */

import { EXTRA_KANJI } from './kanji-extra'
import { KANJI_USAGE } from './kanji-usage'

export interface KanjiEntry {
  char: string
  /** Sens noyau, celui qui explique la majorité des composés */
  meaning: string
  on: string[]
  kun: string[]
  examples: { jp: string; kana: string; fr: string }[]
  /** Aide mémoire, piège, ou explication d'un sens dérivé surprenant */
  note?: string
  /**
   * Contexte concret : où ce caractère se croise réellement, et ce qu'il faut
   * en faire. Répond à « pourquoi ce kanji ici » plutôt qu'à « que signifie-t-il ».
   */
  usage?: string
}

export interface KanjiLesson {
  id: string
  order: number
  title: string
  blurb: string
  chars: KanjiEntry[]
}

export const N5_KANJI: KanjiLesson[] = [
  {
    id: 'k-nombres',
    order: 1,
    title: 'Les nombres de 1 à 10',
    blurb: 'Le point de départ obligatoire : ils apparaissent dans les dates, les prix, les étages, les quantités.',
    chars: [
      { char: '一', meaning: 'un', on: ['イチ'], kun: ['ひと'], examples: [{ jp: '一', kana: 'いち', fr: 'un' }, { jp: '一人', kana: 'ひとり', fr: 'une personne, seul' }], note: 'Un seul trait horizontal. 二 en a deux, 三 en a trois : les trois premiers sont littéralement des bâtons comptés.' },
      { char: '二', meaning: 'deux', on: ['ニ'], kun: ['ふた'], examples: [{ jp: '二', kana: 'に', fr: 'deux' }, { jp: '二人', kana: 'ふたり', fr: 'deux personnes' }] },
      { char: '三', meaning: 'trois', on: ['サン'], kun: ['み'], examples: [{ jp: '三', kana: 'さん', fr: 'trois' }, { jp: '三日', kana: 'みっか', fr: 'le 3, trois jours' }] },
      { char: '四', meaning: 'quatre', on: ['シ'], kun: ['よん', 'よ'], examples: [{ jp: '四', kana: 'よん', fr: 'quatre' }, { jp: '四時', kana: 'よじ', fr: 'quatre heures' }], note: 'シ se prononce comme 死 (la mort) : on préfère donc よん presque partout.' },
      { char: '五', meaning: 'cinq', on: ['ゴ'], kun: ['いつ'], examples: [{ jp: '五', kana: 'ご', fr: 'cinq' }, { jp: '五つ', kana: 'いつつ', fr: 'cinq (objets)' }] },
      { char: '六', meaning: 'six', on: ['ロク'], kun: ['むっ'], examples: [{ jp: '六', kana: 'ろく', fr: 'six' }, { jp: '六本', kana: 'ろっぽん', fr: 'six (objets longs)' }] },
      { char: '七', meaning: 'sept', on: ['シチ'], kun: ['なな'], examples: [{ jp: '七', kana: 'なな', fr: 'sept' }, { jp: '七時', kana: 'しちじ', fr: 'sept heures' }], note: 'Les deux lectures cohabitent vraiment : なな pour compter, しち pour les heures.' },
      { char: '八', meaning: 'huit', on: ['ハチ'], kun: ['やっ'], examples: [{ jp: '八', kana: 'はち', fr: 'huit' }, { jp: '八百屋', kana: 'やおや', fr: 'primeur' }] },
      { char: '九', meaning: 'neuf', on: ['キュウ', 'ク'], kun: ['ここの'], examples: [{ jp: '九', kana: 'きゅう', fr: 'neuf' }, { jp: '九時', kana: 'くじ', fr: 'neuf heures' }], note: 'く uniquement pour les heures : 九時 くじ, mais 九つ ここのつ.' },
      { char: '十', meaning: 'dix', on: ['ジュウ'], kun: ['とお'], examples: [{ jp: '十', kana: 'じゅう', fr: 'dix' }, { jp: '十日', kana: 'とおか', fr: 'le 10, dix jours' }] },
    ],
  },
  {
    id: 'k-grands-nombres',
    order: 2,
    title: 'Grands nombres et argent',
    blurb: 'Indispensable pour les prix. 万 est le piège français : le japonais compte par tranches de 10 000.',
    chars: [
      { char: '百', meaning: 'cent', on: ['ヒャク'], kun: [], examples: [{ jp: '百', kana: 'ひゃく', fr: 'cent' }, { jp: '三百', kana: 'さんびゃく', fr: 'trois cents' }], note: 'Irrégularités sonores : 300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく.' },
      { char: '千', meaning: 'mille', on: ['セン'], kun: ['ち'], examples: [{ jp: '千', kana: 'せん', fr: 'mille' }, { jp: '三千', kana: 'さんぜん', fr: 'trois mille' }], note: 'Irrégularités : 3 000 さんぜん, 8 000 はっせん.' },
      { char: '万', meaning: 'dix mille', on: ['マン'], kun: [], examples: [{ jp: '一万', kana: 'いちまん', fr: 'dix mille' }, { jp: '三万円', kana: 'さんまんえん', fr: '30 000 yens' }], note: 'Jamais まん seul : on dit toujours 一万. Et 30 000 se pense « 3 万 », pas « 30 mille » — c\'est LE réflexe à acquérir pour comprendre un prix à l\'oreille.' },
      { char: '円', meaning: 'yen, rond', on: ['エン'], kun: ['まる'], examples: [{ jp: '円', kana: 'えん', fr: 'yen' }, { jp: '千円', kana: 'せんえん', fr: 'mille yens' }], note: 'Le sens premier est « rond » — la monnaie tire son nom de sa forme.' },
    ],
  },
  {
    id: 'k-semaine',
    order: 3,
    title: 'Les jours de la semaine',
    blurb: 'Sept kanji qui servent double : les jours, et les cinq éléments. Ils reviennent partout dans les horaires d\'ouverture.',
    chars: [
      { char: '日', meaning: 'jour, soleil', on: ['ニチ', 'ジツ'], kun: ['ひ', 'び'], examples: [{ jp: '日曜日', kana: 'にちようび', fr: 'dimanche' }, { jp: '今日', kana: 'きょう', fr: 'aujourd\'hui' }, { jp: '日本', kana: 'にほん', fr: 'Japon' }], note: 'Le kanji le plus fréquent de la langue. 日本 = « origine du soleil », d\'où « pays du soleil levant ».' },
      { char: '月', meaning: 'lune, mois', on: ['ゲツ', 'ガツ'], kun: ['つき'], examples: [{ jp: '月曜日', kana: 'げつようび', fr: 'lundi' }, { jp: '一月', kana: 'いちがつ', fr: 'janvier' }], note: 'ガツ pour les mois du calendrier, ゲツ pour lundi. Ton voyage est en 一月.' },
      { char: '火', meaning: 'feu', on: ['カ'], kun: ['ひ'], examples: [{ jp: '火曜日', kana: 'かようび', fr: 'mardi' }, { jp: '花火', kana: 'はなび', fr: 'feu d\'artifice' }] },
      { char: '水', meaning: 'eau', on: ['スイ'], kun: ['みず'], examples: [{ jp: '水曜日', kana: 'すいようび', fr: 'mercredi' }, { jp: 'お水', kana: 'おみず', fr: 'eau (à boire)' }] },
      { char: '木', meaning: 'arbre, bois', on: ['モク'], kun: ['き'], examples: [{ jp: '木曜日', kana: 'もくようび', fr: 'jeudi' }, { jp: '木', kana: 'き', fr: 'arbre' }] },
      { char: '金', meaning: 'or, argent, métal', on: ['キン'], kun: ['かね'], examples: [{ jp: '金曜日', kana: 'きんようび', fr: 'vendredi' }, { jp: 'お金', kana: 'おかね', fr: 'argent' }], note: 'Même kanji pour le métal précieux et l\'argent qu\'on dépense. 現金 げんきん = espèces.' },
      { char: '土', meaning: 'terre, sol', on: ['ド'], kun: ['つち'], examples: [{ jp: '土曜日', kana: 'どようび', fr: 'samedi' }, { jp: 'お土産', kana: 'おみやげ', fr: 'souvenir' }], note: 'お土産 est une lecture totalement irrégulière à mémoriser telle quelle : « produit du terroir ».' },
    ],
  },
  {
    id: 'k-temps',
    order: 4,
    title: 'Le temps et les horaires',
    blurb: 'Pour lire un panneau d\'ouverture, un billet de train, un horaire de petit-déjeuner.',
    chars: [
      { char: '年', meaning: 'année', on: ['ネン'], kun: ['とし'], examples: [{ jp: '今年', kana: 'ことし', fr: 'cette année' }, { jp: '一年', kana: 'いちねん', fr: 'un an' }] },
      { char: '時', meaning: 'heure, moment', on: ['ジ'], kun: ['とき'], examples: [{ jp: '何時', kana: 'なんじ', fr: 'quelle heure' }, { jp: '時々', kana: 'ときどき', fr: 'parfois' }] },
      { char: '分', meaning: 'minute, partie, comprendre', on: ['フン', 'ブン'], kun: ['わ'], examples: [{ jp: '五分', kana: 'ごふん', fr: 'cinq minutes' }, { jp: '分かりました', kana: 'わかりました', fr: 'j\'ai compris' }, { jp: '半分', kana: 'はんぶん', fr: 'la moitié' }], note: 'Le sens noyau est « diviser, séparer ». D\'où la minute (une division de l\'heure) — et 分かる, « comprendre », littéralement « arriver à distinguer les choses les unes des autres ». C\'est pour ça que ce kanji apparaît dans 分かりました.' },
      { char: '半', meaning: 'moitié', on: ['ハン'], kun: ['なか'], examples: [{ jp: '二時半', kana: 'にじはん', fr: 'deux heures et demie' }, { jp: '半額', kana: 'はんがく', fr: 'moitié prix' }] },
      { char: '今', meaning: 'maintenant', on: ['コン'], kun: ['いま'], examples: [{ jp: '今', kana: 'いま', fr: 'maintenant' }, { jp: '今日', kana: 'きょう', fr: 'aujourd\'hui' }] },
      { char: '前', meaning: 'avant, devant', on: ['ゼン'], kun: ['まえ'], examples: [{ jp: '前', kana: 'まえ', fr: 'devant, avant' }, { jp: '午前', kana: 'ごぜん', fr: 'matin, a.m.' }] },
      { char: '後', meaning: 'après, derrière', on: ['ゴ', 'コウ'], kun: ['あと', 'うし'], examples: [{ jp: '午後', kana: 'ごご', fr: 'après-midi' }, { jp: '後ろ', kana: 'うしろ', fr: 'derrière' }] },
      { char: '午', meaning: 'midi', on: ['ゴ'], kun: [], examples: [{ jp: '午前', kana: 'ごぜん', fr: 'avant midi' }, { jp: '午後', kana: 'ごご', fr: 'après midi' }], note: 'Ne s\'emploie pratiquement jamais seul : il vit dans 午前 et 午後.' },
      { char: '間', meaning: 'intervalle, entre', on: ['カン'], kun: ['あいだ'], examples: [{ jp: '時間', kana: 'じかん', fr: 'temps, heure (durée)' }, { jp: '一週間', kana: 'いっしゅうかん', fr: 'une semaine' }], note: 'Un soleil (日) encadré par un portail (門) : l\'espace entre deux choses.' },
      { char: '毎', meaning: 'chaque', on: ['マイ'], kun: [], examples: [{ jp: '毎日', kana: 'まいにち', fr: 'chaque jour' }, { jp: '毎年', kana: 'まいとし', fr: 'chaque année' }] },
    ],
  },
  {
    id: 'k-personnes',
    order: 5,
    title: 'Les personnes et la famille',
    blurb: 'Se présenter, parler de sa famille, lire les panneaux de toilettes et de bains.',
    chars: [
      { char: '人', meaning: 'personne', on: ['ジン', 'ニン'], kun: ['ひと'], examples: [{ jp: '人', kana: 'ひと', fr: 'personne' }, { jp: 'フランス人', kana: 'フランスじん', fr: 'Français' }, { jp: '三人', kana: 'さんにん', fr: 'trois personnes' }], note: 'ジン pour les nationalités, ニン pour compter. Le dessin représente deux jambes.' },
      { char: '男', meaning: 'homme', on: ['ダン'], kun: ['おとこ'], examples: [{ jp: '男', kana: 'おとこ', fr: 'homme' }, { jp: '男の人', kana: 'おとこのひと', fr: 'un homme' }], note: 'À reconnaître impérativement sur les rideaux de bains publics et les toilettes.' },
      { char: '女', meaning: 'femme', on: ['ジョ'], kun: ['おんな'], examples: [{ jp: '女', kana: 'おんな', fr: 'femme' }, { jp: '女の人', kana: 'おんなのひと', fr: 'une femme' }] },
      { char: '子', meaning: 'enfant', on: ['シ'], kun: ['こ'], examples: [{ jp: '子ども', kana: 'こども', fr: 'enfant' }, { jp: '男の子', kana: 'おとこのこ', fr: 'garçon' }] },
      { char: '母', meaning: 'mère', on: ['ボ'], kun: ['はは'], examples: [{ jp: '母', kana: 'はは', fr: 'ma mère' }, { jp: 'お母さん', kana: 'おかあさん', fr: 'mère (poli)' }], note: 'Règle sociale : 母 pour parler de SA mère, お母さん pour celle des autres.' },
      { char: '父', meaning: 'père', on: ['フ'], kun: ['ちち'], examples: [{ jp: '父', kana: 'ちち', fr: 'mon père' }, { jp: 'お父さん', kana: 'おとうさん', fr: 'père (poli)' }] },
      { char: '友', meaning: 'ami', on: ['ユウ'], kun: ['とも'], examples: [{ jp: '友達', kana: 'ともだち', fr: 'ami' }, { jp: '友人', kana: 'ゆうじん', fr: 'ami (formel)' }] },
    ],
  },
  {
    id: 'k-ecole',
    order: 6,
    title: 'Apprendre, lire, nommer',
    blurb: 'Le vocabulaire de la langue et de l\'identité : dire ce qu\'on étudie, donner son nom, demander « quoi ».',
    chars: [
      { char: '先', meaning: 'avant, en avance', on: ['セン'], kun: ['さき'], examples: [{ jp: '先生', kana: 'せんせい', fr: 'professeur' }, { jp: '先週', kana: 'せんしゅう', fr: 'la semaine dernière' }], note: '先生 = « né avant » : celui qui a l\'antériorité, donc le maître.' },
      { char: '生', meaning: 'vie, naître, cru', on: ['セイ', 'ショウ'], kun: ['い', 'う', 'なま'], examples: [{ jp: '学生', kana: 'がくせい', fr: 'étudiant' }, { jp: '生ビール', kana: 'なまビール', fr: 'bière pression' }, { jp: '生卵', kana: 'なまたまご', fr: 'œuf cru' }], note: 'Kanji à double vie utile au restaurant : なま signifie « cru, non transformé », d\'où la bière pression (non pasteurisée).' },
      { char: '学', meaning: 'étudier', on: ['ガク'], kun: ['まな'], examples: [{ jp: '学校', kana: 'がっこう', fr: 'école' }, { jp: '大学', kana: 'だいがく', fr: 'université' }, { jp: '独学', kana: 'どくがく', fr: 'en autodidacte' }] },
      { char: '校', meaning: 'école (établissement)', on: ['コウ'], kun: [], examples: [{ jp: '学校', kana: 'がっこう', fr: 'école' }, { jp: '高校', kana: 'こうこう', fr: 'lycée' }] },
      { char: '本', meaning: 'livre, origine, compteur d\'objets longs', on: ['ホン'], kun: ['もと'], examples: [{ jp: '本', kana: 'ほん', fr: 'livre' }, { jp: '日本', kana: 'にほん', fr: 'Japon' }, { jp: '三本', kana: 'さんぼん', fr: 'trois (objets longs)' }], note: 'Un arbre 木 avec un trait à la racine : le sens premier est « origine, base ». D\'où « livre » (source du savoir) et 日本 (origine du soleil).' },
      { char: '語', meaning: 'langue, mot', on: ['ゴ'], kun: ['かた'], examples: [{ jp: '日本語', kana: 'にほんご', fr: 'japonais (langue)' }, { jp: 'フランス語', kana: 'フランスご', fr: 'français' }], note: 'Suffixe universel des langues : [pays] + 語.' },
      { char: '文', meaning: 'texte, phrase', on: ['ブン'], kun: [], examples: [{ jp: '文', kana: 'ぶん', fr: 'phrase' }, { jp: '文法', kana: 'ぶんぽう', fr: 'grammaire' }] },
      { char: '字', meaning: 'caractère', on: ['ジ'], kun: [], examples: [{ jp: '漢字', kana: 'かんじ', fr: 'kanji' }, { jp: '文字', kana: 'もじ', fr: 'caractère, lettre' }], note: '漢字 = « caractères des Han », c\'est-à-dire chinois.' },
      { char: '名', meaning: 'nom', on: ['メイ', 'ミョウ'], kun: ['な'], examples: [{ jp: '名前', kana: 'なまえ', fr: 'nom' }, { jp: '有名', kana: 'ゆうめい', fr: 'célèbre' }, { jp: '何名様', kana: 'なんめいさま', fr: 'combien de personnes (poli)' }], note: '名 sert aussi de compteur de personnes en langage de service : 二名 にめい.' },
      { char: '何', meaning: 'quoi, combien', on: ['カ'], kun: ['なに', 'なん'], examples: [{ jp: '何', kana: 'なに', fr: 'quoi' }, { jp: '何時', kana: 'なんじ', fr: 'quelle heure' }, { jp: '何人', kana: 'なんにん', fr: 'combien de personnes' }], note: 'なん devant で, じ, にん, ばん. なに ailleurs. Le kanji le plus utile pour poser une question.' },
    ],
  },
  {
    id: 'k-lieux',
    order: 7,
    title: 'Lieux, transports, communication',
    blurb: 'De quoi lire une enseigne, une gare, un panneau de direction.',
    chars: [
      { char: '国', meaning: 'pays', on: ['コク'], kun: ['くに'], examples: [{ jp: '国', kana: 'くに', fr: 'pays' }, { jp: '外国', kana: 'がいこく', fr: 'étranger (pays)' }, { jp: '中国', kana: 'ちゅうごく', fr: 'Chine' }] },
      { char: '家', meaning: 'maison, famille', on: ['カ', 'ケ'], kun: ['いえ', 'うち'], examples: [{ jp: '家', kana: 'いえ', fr: 'maison' }, { jp: '家族', kana: 'かぞく', fr: 'famille' }] },
      { char: '店', meaning: 'boutique', on: ['テン'], kun: ['みせ'], examples: [{ jp: '店', kana: 'みせ', fr: 'magasin' }, { jp: '店内', kana: 'てんない', fr: 'à l\'intérieur du magasin' }, { jp: '喫茶店', kana: 'きっさてん', fr: 'café' }], note: '店内で = « sur place », la réponse à la question de caisse au konbini.' },
      { char: '駅', meaning: 'gare', on: ['エキ'], kun: [], examples: [{ jp: '駅', kana: 'えき', fr: 'gare' }, { jp: '東京駅', kana: 'とうきょうえき', fr: 'gare de Tokyo' }, { jp: '駅員', kana: 'えきいん', fr: 'agent de gare' }] },
      { char: '社', meaning: 'société, sanctuaire', on: ['シャ'], kun: [], examples: [{ jp: '会社', kana: 'かいしゃ', fr: 'entreprise' }, { jp: '神社', kana: 'じんじゃ', fr: 'sanctuaire shinto' }] },
      { char: '会', meaning: 'rencontrer, réunion', on: ['カイ'], kun: ['あ'], examples: [{ jp: '会います', kana: 'あいます', fr: 'rencontrer' }, { jp: 'お会計', kana: 'おかいけい', fr: 'l\'addition' }, { jp: '社会', kana: 'しゃかい', fr: 'société' }], note: 'お会計 : littéralement « le compte de la rencontre » — c\'est le mot pour demander l\'addition.' },
      { char: '車', meaning: 'voiture, véhicule', on: ['シャ'], kun: ['くるま'], examples: [{ jp: '車', kana: 'くるま', fr: 'voiture' }, { jp: '電車', kana: 'でんしゃ', fr: 'train' }, { jp: '乗車券', kana: 'じょうしゃけん', fr: 'titre de transport' }], note: 'Le dessin vient d\'un char vu de dessus, avec son essieu et ses roues.' },
      { char: '道', meaning: 'route, voie', on: ['ドウ'], kun: ['みち'], examples: [{ jp: '道', kana: 'みち', fr: 'rue, chemin' }, { jp: '北海道', kana: 'ほっかいどう', fr: 'Hokkaidō' }], note: 'Aussi la « voie » au sens spirituel : 柔道 じゅうどう, 書道 しょどう.' },
      { char: '電', meaning: 'électricité', on: ['デン'], kun: [], examples: [{ jp: '電車', kana: 'でんしゃ', fr: 'train (électrique)' }, { jp: '電話', kana: 'でんわ', fr: 'téléphone' }] },
      { char: '話', meaning: 'parler, histoire', on: ['ワ'], kun: ['はな'], examples: [{ jp: '話します', kana: 'はなします', fr: 'parler' }, { jp: '電話', kana: 'でんわ', fr: 'téléphone' }, { jp: '会話', kana: 'かいわ', fr: 'conversation' }], note: 'Contient 言 (parole) à gauche : tous les kanji de parole le portent.' },
    ],
  },
  {
    id: 'k-verbes',
    order: 8,
    title: 'Les verbes essentiels',
    blurb: 'La leçon la plus rentable : ces treize kanji couvrent la majorité des verbes que tu utiliseras.',
    chars: [
      { char: '見', meaning: 'voir, regarder', on: ['ケン'], kun: ['み'], examples: [{ jp: '見ます', kana: 'みます', fr: 'voir, regarder' }, { jp: '見てもいいですか', kana: 'みてもいいですか', fr: 'je peux regarder ?' }], note: 'Un œil 目 posé sur des jambes : ce qui se déplace pour regarder.' },
      { char: '聞', meaning: 'écouter, demander', on: ['ブン'], kun: ['き'], examples: [{ jp: '聞きます', kana: 'ききます', fr: 'écouter, demander' }, { jp: '新聞', kana: 'しんぶん', fr: 'journal' }], note: 'Une oreille 耳 dans un portail 門 : on tend l\'oreille à la porte. Sert aussi pour « demander ».' },
      { char: '言', meaning: 'dire', on: ['ゲン'], kun: ['い'], examples: [{ jp: '言います', kana: 'いいます', fr: 'dire' }, { jp: 'もう一度言ってください', kana: 'もういちどいってください', fr: 'répétez, svp' }] },
      { char: '読', meaning: 'lire', on: ['ドク'], kun: ['よ'], examples: [{ jp: '読みます', kana: 'よみます', fr: 'lire' }, { jp: '読書', kana: 'どくしょ', fr: 'lecture' }] },
      { char: '書', meaning: 'écrire', on: ['ショ'], kun: ['か'], examples: [{ jp: '書きます', kana: 'かきます', fr: 'écrire' }, { jp: 'ここに書いてください', kana: 'ここにかいてください', fr: 'écrivez ici, svp' }], note: 'Ta arme secrète en voyage : quand tu ne comprends pas un chiffre, demande qu\'on l\'écrive.' },
      { char: '食', meaning: 'manger, nourriture', on: ['ショク'], kun: ['た', 'く'], examples: [{ jp: '食べます', kana: 'たべます', fr: 'manger' }, { jp: '食堂', kana: 'しょくどう', fr: 'cantine' }, { jp: '定食', kana: 'ていしょく', fr: 'menu complet' }], note: 'Le kanji des menus : 食券 しょっけん (ticket-repas), 朝食 ちょうしょく (petit-déjeuner), 食べ放題 (à volonté).' },
      { char: '飲', meaning: 'boire', on: ['イン'], kun: ['の'], examples: [{ jp: '飲みます', kana: 'のみます', fr: 'boire' }, { jp: '飲み物', kana: 'のみもの', fr: 'boisson' }, { jp: '飲み放題', kana: 'のみほうだい', fr: 'boissons à volonté' }] },
      { char: '行', meaning: 'aller', on: ['コウ'], kun: ['い'], examples: [{ jp: '行きます', kana: 'いきます', fr: 'aller' }, { jp: '銀行', kana: 'ぎんこう', fr: 'banque' }, { jp: '旅行', kana: 'りょこう', fr: 'voyage' }] },
      { char: '来', meaning: 'venir', on: ['ライ'], kun: ['き', 'く'], examples: [{ jp: '来ます', kana: 'きます', fr: 'venir' }, { jp: 'フランスから来ました', kana: 'フランスからきました', fr: 'je viens de France' }] },
      { char: '出', meaning: 'sortir', on: ['シュツ'], kun: ['で', 'だ'], examples: [{ jp: '出口', kana: 'でぐち', fr: 'sortie' }, { jp: '出ます', kana: 'でます', fr: 'sortir' }, { jp: '出身', kana: 'しゅっしん', fr: 'origine' }], note: '出口 et 入口 sont les deux mots à repérer en priorité dans une gare.' },
      { char: '入', meaning: 'entrer', on: ['ニュウ'], kun: ['はい', 'い'], examples: [{ jp: '入口', kana: 'いりぐち', fr: 'entrée' }, { jp: '入っています', kana: 'はいっています', fr: 'c\'est contenu dedans' }], note: '入っていますか sert à demander si un plat contient un ingrédient — crucial en cas d\'allergie.' },
      { char: '立', meaning: 'se tenir debout', on: ['リツ'], kun: ['た'], examples: [{ jp: '立ちます', kana: 'たちます', fr: 'se lever' }, { jp: '立入禁止', kana: 'たちいりきんし', fr: 'entrée interdite' }] },
      { char: '休', meaning: 'se reposer, congé', on: ['キュウ'], kun: ['やす'], examples: [{ jp: '休みます', kana: 'やすみます', fr: 'se reposer' }, { jp: '定休日', kana: 'ていきゅうび', fr: 'jour de fermeture' }], note: 'Une personne 人 contre un arbre 木 : l\'image du repos. 定休日 est à vérifier avant de traverser la ville pour un restaurant.' },
    ],
  },
  {
    id: 'k-position',
    order: 9,
    title: 'Position et directions',
    blurb: 'Pour comprendre une réponse quand tu demandes ton chemin, et lire les sorties de gare.',
    chars: [
      { char: '上', meaning: 'dessus, haut', on: ['ジョウ'], kun: ['うえ', 'あ'], examples: [{ jp: '上', kana: 'うえ', fr: 'dessus' }, { jp: '上手', kana: 'じょうず', fr: 'doué' }] },
      { char: '下', meaning: 'dessous, bas', on: ['カ', 'ゲ'], kun: ['した', 'くだ'], examples: [{ jp: '下', kana: 'した', fr: 'dessous' }, { jp: '下さい', kana: 'ください', fr: 'donnez-moi' }, { jp: '地下', kana: 'ちか', fr: 'sous-sol' }], note: 'ください s\'écrit 下さい : littéralement « abaissez vers moi », d\'où « donnez-moi ». On l\'écrit presque toujours en kana.' },
      { char: '中', meaning: 'dedans, milieu', on: ['チュウ'], kun: ['なか'], examples: [{ jp: '中', kana: 'なか', fr: 'dedans' }, { jp: '中国', kana: 'ちゅうごく', fr: 'Chine' }, { jp: '営業中', kana: 'えいぎょうちゅう', fr: 'ouvert' }], note: '〜中 en suffixe = « en cours de » : 営業中 (ouvert), 準備中 (en préparation, donc fermé).' },
      { char: '外', meaning: 'dehors, extérieur', on: ['ガイ'], kun: ['そと'], examples: [{ jp: '外', kana: 'そと', fr: 'dehors' }, { jp: '外国人', kana: 'がいこくじん', fr: 'étranger' }] },
      { char: '左', meaning: 'gauche', on: ['サ'], kun: ['ひだり'], examples: [{ jp: '左', kana: 'ひだり', fr: 'gauche' }, { jp: '左側', kana: 'ひだりがわ', fr: 'côté gauche' }] },
      { char: '右', meaning: 'droite', on: ['ユウ'], kun: ['みぎ'], examples: [{ jp: '右', kana: 'みぎ', fr: 'droite' }, { jp: '右に曲がってください', kana: 'みぎにまがってください', fr: 'tournez à droite' }] },
      { char: '東', meaning: 'est', on: ['トウ'], kun: ['ひがし'], examples: [{ jp: '東', kana: 'ひがし', fr: 'est' }, { jp: '東京', kana: 'とうきょう', fr: 'Tokyo' }, { jp: '東口', kana: 'ひがしぐち', fr: 'sortie est' }], note: '東京 = « capitale de l\'est ». Les grandes gares se repèrent par leurs sorties cardinales.' },
      { char: '西', meaning: 'ouest', on: ['セイ'], kun: ['にし'], examples: [{ jp: '西', kana: 'にし', fr: 'ouest' }, { jp: '西口', kana: 'にしぐち', fr: 'sortie ouest' }] },
      { char: '南', meaning: 'sud', on: ['ナン'], kun: ['みなみ'], examples: [{ jp: '南', kana: 'みなみ', fr: 'sud' }, { jp: '南口', kana: 'みなみぐち', fr: 'sortie sud' }] },
      { char: '北', meaning: 'nord', on: ['ホク'], kun: ['きた'], examples: [{ jp: '北', kana: 'きた', fr: 'nord' }, { jp: '北海道', kana: 'ほっかいどう', fr: 'Hokkaidō' }] },
    ],
  },
  {
    id: 'k-adjectifs',
    order: 10,
    title: 'Décrire : tailles, quantités, prix',
    blurb: 'Ces dix kanji te permettent de qualifier ce que tu vois et d\'apprécier un prix.',
    chars: [
      { char: '大', meaning: 'grand', on: ['ダイ', 'タイ'], kun: ['おお'], examples: [{ jp: '大きい', kana: 'おおきい', fr: 'grand' }, { jp: '大人', kana: 'おとな', fr: 'adulte' }, { jp: '大盛り', kana: 'おおもり', fr: 'grande portion' }], note: '大人 (おとな) est une lecture irrégulière. 大人一枚 = « un billet adulte ».' },
      { char: '小', meaning: 'petit', on: ['ショウ'], kun: ['ちい', 'こ'], examples: [{ jp: '小さい', kana: 'ちいさい', fr: 'petit' }, { jp: '小学校', kana: 'しょうがっこう', fr: 'école primaire' }] },
      { char: '多', meaning: 'nombreux', on: ['タ'], kun: ['おお'], examples: [{ jp: '多い', kana: 'おおい', fr: 'nombreux' }, { jp: '多分', kana: 'たぶん', fr: 'probablement' }] },
      { char: '少', meaning: 'peu', on: ['ショウ'], kun: ['すこ', 'すく'], examples: [{ jp: '少し', kana: 'すこし', fr: 'un peu' }, { jp: '少々', kana: 'しょうしょう', fr: 'un instant (poli)' }], note: '少々お待ちください : la formule que tu entendras à chaque caisse.' },
      { char: '長', meaning: 'long, chef', on: ['チョウ'], kun: ['なが'], examples: [{ jp: '長い', kana: 'ながい', fr: 'long' }, { jp: '社長', kana: 'しゃちょう', fr: 'PDG' }] },
      { char: '高', meaning: 'haut, cher', on: ['コウ'], kun: ['たか'], examples: [{ jp: '高い', kana: 'たかい', fr: 'cher, haut' }, { jp: '高校', kana: 'こうこう', fr: 'lycée' }], note: 'Un seul mot pour « haut » et « cher » — le prix est une hauteur.' },
      { char: '安', meaning: 'pas cher, paisible', on: ['アン'], kun: ['やす'], examples: [{ jp: '安い', kana: 'やすい', fr: 'pas cher' }, { jp: '安全', kana: 'あんぜん', fr: 'sécurité' }] },
      { char: '新', meaning: 'nouveau', on: ['シン'], kun: ['あたら'], examples: [{ jp: '新しい', kana: 'あたらしい', fr: 'nouveau' }, { jp: '新幹線', kana: 'しんかんせん', fr: 'shinkansen' }, { jp: '新聞', kana: 'しんぶん', fr: 'journal' }], note: '新幹線 = « nouvelle ligne principale ».' },
      { char: '古', meaning: 'vieux, ancien', on: ['コ'], kun: ['ふる'], examples: [{ jp: '古い', kana: 'ふるい', fr: 'vieux' }, { jp: '中古', kana: 'ちゅうこ', fr: 'd\'occasion' }] },
      { char: '白', meaning: 'blanc', on: ['ハク'], kun: ['しろ'], examples: [{ jp: '白い', kana: 'しろい', fr: 'blanc' }, { jp: '白', kana: 'しろ', fr: 'le blanc' }] },
    ],
  },
  {
    id: 'k-nature',
    order: 11,
    title: 'La nature et le ciel',
    blurb: 'Météo, paysages, et les mots qui reviennent dans les noms de lieux.',
    chars: [
      { char: '天', meaning: 'ciel', on: ['テン'], kun: [], examples: [{ jp: '天気', kana: 'てんき', fr: 'météo' }, { jp: '天ぷら', kana: 'てんぷら', fr: 'tempura' }], note: 'Sur un menu, 天 abrège 天ぷら : 天丼 てんどん, 天そば てんそば.' },
      { char: '気', meaning: 'air, esprit, énergie', on: ['キ'], kun: [], examples: [{ jp: '天気', kana: 'てんき', fr: 'météo' }, { jp: '元気', kana: 'げんき', fr: 'en forme' }, { jp: '気をつけて', kana: 'きをつけて', fr: 'fais attention' }] },
      { char: '雨', meaning: 'pluie', on: ['ウ'], kun: ['あめ'], examples: [{ jp: '雨', kana: 'あめ', fr: 'pluie' }, { jp: '大雨', kana: 'おおあめ', fr: 'forte pluie' }], note: 'Le dessin figure des gouttes tombant d\'un nuage.' },
      { char: '山', meaning: 'montagne', on: ['サン'], kun: ['やま'], examples: [{ jp: '山', kana: 'やま', fr: 'montagne' }, { jp: '富士山', kana: 'ふじさん', fr: 'mont Fuji' }] },
      { char: '川', meaning: 'rivière', on: ['セン'], kun: ['かわ'], examples: [{ jp: '川', kana: 'かわ', fr: 'rivière' }, { jp: '神奈川', kana: 'かながわ', fr: 'Kanagawa' }] },
      { char: '田', meaning: 'rizière', on: ['デン'], kun: ['た'], examples: [{ jp: '田', kana: 'た', fr: 'rizière' }, { jp: '田中', kana: 'たなか', fr: 'Tanaka (nom)' }], note: 'Omniprésent dans les noms de famille : 田中, 山田, 田村.' },
      { char: '花', meaning: 'fleur', on: ['カ'], kun: ['はな'], examples: [{ jp: '花', kana: 'はな', fr: 'fleur' }, { jp: '花見', kana: 'はなみ', fr: 'contemplation des cerisiers' }] },
      { char: '魚', meaning: 'poisson', on: ['ギョ'], kun: ['さかな'], examples: [{ jp: '魚', kana: 'さかな', fr: 'poisson' }, { jp: '焼き魚', kana: 'やきざかな', fr: 'poisson grillé' }] },
      { char: '鳥', meaning: 'oiseau', on: ['チョウ'], kun: ['とり'], examples: [{ jp: '鳥', kana: 'とり', fr: 'oiseau' }, { jp: '焼き鳥', kana: 'やきとり', fr: 'brochettes de poulet' }], note: 'Sur un menu, 鳥 et 鶏 s\'emploient indifféremment pour le poulet.' },
      { char: '犬', meaning: 'chien', on: ['ケン'], kun: ['いぬ'], examples: [{ jp: '犬', kana: 'いぬ', fr: 'chien' }, { jp: '子犬', kana: 'こいぬ', fr: 'chiot' }] },
    ],
  },
  {
    id: 'k-corps',
    order: 12,
    title: 'Le corps',
    blurb: 'Pour expliquer où tu as mal — le scénario le plus probable d\'un voyage d\'hiver.',
    chars: [
      { char: '目', meaning: 'œil', on: ['モク'], kun: ['め'], examples: [{ jp: '目', kana: 'め', fr: 'œil' }, { jp: '二つ目', kana: 'ふたつめ', fr: 'le deuxième' }], note: '〜目 forme les ordinaux : 二つ目の信号 = « le deuxième feu », essentiel pour suivre une direction.' },
      { char: '耳', meaning: 'oreille', on: ['ジ'], kun: ['みみ'], examples: [{ jp: '耳', kana: 'みみ', fr: 'oreille' }] },
      { char: '口', meaning: 'bouche, ouverture', on: ['コウ'], kun: ['くち'], examples: [{ jp: '口', kana: 'くち', fr: 'bouche' }, { jp: '出口', kana: 'でぐち', fr: 'sortie' }, { jp: '入口', kana: 'いりぐち', fr: 'entrée' }], note: 'Le sens dérivé « ouverture » est bien plus utile que « bouche » : toutes les sorties de gare le portent.' },
      { char: '手', meaning: 'main', on: ['シュ'], kun: ['て'], examples: [{ jp: '手', kana: 'て', fr: 'main' }, { jp: '上手', kana: 'じょうず', fr: 'doué' }, { jp: 'お手洗い', kana: 'おてあらい', fr: 'toilettes' }], note: 'お手洗い = « le lavage des mains », la façon polie de dire toilettes.' },
      { char: '足', meaning: 'pied, jambe, suffire', on: ['ソク'], kun: ['あし', 'た'], examples: [{ jp: '足', kana: 'あし', fr: 'pied, jambe' }, { jp: '足りません', kana: 'たりません', fr: 'ce n\'est pas suffisant' }] },
    ],
  },
]

/**
 * Index plat : caractère → entrée, pour gloser n'importe quel mot japonais.
 * Inclut les kanji hors N5 fréquents dans le vocabulaire de voyage : sans eux,
 * la glose afficherait « hors programme » pour trois occurrences sur quatre,
 * ce qui serait plus frustrant qu'utile.
 */
export const KANJI_INDEX = new Map<
  string,
  KanjiEntry & { lesson: string; lessonOrder: number; n5: boolean }
>([
  ...N5_KANJI.flatMap((l) =>
    l.chars.map(
      (c) =>
        [
          c.char,
          { ...c, usage: c.usage ?? KANJI_USAGE[c.char], lesson: l.title, lessonOrder: l.order, n5: true },
        ] as const,
    ),
  ),
  ...EXTRA_KANJI.flatMap((g) =>
    g.chars.map(
      (c) =>
        [
          c.char,
          { ...c, usage: c.usage ?? KANJI_USAGE[c.char], lesson: g.title, lessonOrder: 99, n5: false },
        ] as const,
    ),
  ),
])

export const N5_KANJI_COUNT = N5_KANJI.reduce((n, l) => n + l.chars.length, 0)

const KANJI_RE = /[一-龯]/u

export function isKanji(ch: string): boolean {
  return KANJI_RE.test(ch)
}

/**
 * Décompose un mot japonais en ses kanji connus, sans doublons.
 * Sert à expliquer pourquoi tel caractère apparaît dans tel mot.
 */
export function glossKanji(text: string): (KanjiEntry & { lesson: string; n5: boolean })[] {
  const seen = new Set<string>()
  const out: (KanjiEntry & { lesson: string; n5: boolean })[] = []
  for (const ch of text) {
    if (!isKanji(ch) || seen.has(ch)) continue
    seen.add(ch)
    const entry = KANJI_INDEX.get(ch)
    if (entry) out.push(entry)
  }
  return out
}

/** Kanji présents dans un texte mais absents de la liste N5 (hors périmètre). */
export function unknownKanji(text: string): string[] {
  const out = new Set<string>()
  for (const ch of text) {
    if (isKanji(ch) && !KANJI_INDEX.has(ch)) out.add(ch)
  }
  return [...out]
}
