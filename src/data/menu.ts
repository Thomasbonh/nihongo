import type { MenuEntry } from './types'

/**
 * Les kanji et mots qu'on rencontre réellement sur un menu japonais.
 * Objectif : décoder un plat inconnu par recomposition, pas par mémorisation du plat entier.
 */
export const MENU_ENTRIES: MenuEntry[] = [
  // ── VIANDES ──
  { id: 'm-niku', jp: '肉', kana: 'にく', romaji: 'niku', fr: 'viande', group: 'viande', examples: [{ jp: '肉じゃが', kana: 'にくじゃが', fr: 'bœuf et pommes de terre mijotés' }, { jp: '肉うどん', kana: 'にくうどん', fr: 'udon garnis de bœuf' }] },
  { id: 'm-gyuu', jp: '牛', kana: 'ぎゅう / うし', romaji: 'gyū / ushi', fr: 'bœuf', group: 'viande', examples: [{ jp: '牛丼', kana: 'ぎゅうどん', fr: 'bol de riz au bœuf' }, { jp: '和牛', kana: 'わぎゅう', fr: 'bœuf japonais (haut de gamme)' }] },
  { id: 'm-buta', jp: '豚', kana: 'ぶた / とん', romaji: 'buta / ton', fr: 'porc', group: 'viande', examples: [{ jp: '豚カツ', kana: 'とんカツ', fr: 'porc pané frit' }, { jp: '豚汁', kana: 'とんじる', fr: 'soupe miso au porc' }, { jp: '豚骨', kana: 'とんこつ', fr: 'bouillon d\'os de porc' }] },
  { id: 'm-tori', jp: '鶏', kana: 'とり / けい', romaji: 'tori / kei', fr: 'poulet', group: 'viande', note: 'Le kanji 鳥 (oiseau) est utilisé de façon interchangeable sur beaucoup de menus.', examples: [{ jp: '焼き鳥', kana: 'やきとり', fr: 'brochettes de poulet' }, { jp: '鶏の唐揚げ', kana: 'とりのからあげ', fr: 'poulet frit' }] },
  { id: 'm-hiki', jp: 'ひき肉', kana: 'ひきにく', romaji: 'hikiniku', fr: 'viande hachée', group: 'viande' },
  { id: 'm-motsu', jp: 'もつ', kana: 'もつ', romaji: 'motsu', fr: 'abats', group: 'viande', note: 'Aussi ホルモン. À repérer si tu préfères éviter.', examples: [{ jp: 'もつ煮', kana: 'もつに', fr: 'abats mijotés' }] },

  // ── MER ──
  { id: 'm-sakana', jp: '魚', kana: 'さかな / ぎょ', romaji: 'sakana / gyo', fr: 'poisson', group: 'mer', examples: [{ jp: '焼き魚', kana: 'やきざかな', fr: 'poisson grillé' }] },
  { id: 'm-kaisen', jp: '海鮮', kana: 'かいせん', romaji: 'kaisen', fr: 'fruits de mer', group: 'mer', examples: [{ jp: '海鮮丼', kana: 'かいせんどん', fr: 'bol de riz aux fruits de mer crus' }] },
  { id: 'm-sake', jp: '鮭', kana: 'さけ / しゃけ', romaji: 'sake / shake', fr: 'saumon', group: 'mer', examples: [{ jp: '鮭の塩焼き', kana: 'さけのしおやき', fr: 'saumon grillé au sel' }] },
  { id: 'm-maguro', jp: '鮪', kana: 'まぐろ', romaji: 'maguro', fr: 'thon', group: 'mer', note: 'Le plus souvent écrit マグロ en katakana.' },
  { id: 'm-saba', jp: '鯖', kana: 'さば', romaji: 'saba', fr: 'maquereau', group: 'mer', examples: [{ jp: '鯖の味噌煮', kana: 'さばのみそに', fr: 'maquereau mijoté au miso' }] },
  { id: 'm-unagi', jp: '鰻', kana: 'うなぎ', romaji: 'unagi', fr: 'anguille', group: 'mer', examples: [{ jp: 'うな重', kana: 'うなじゅう', fr: 'anguille grillée sur riz (boîte laquée)' }] },
  { id: 'm-ebi', jp: '海老', kana: 'えび', romaji: 'ebi', fr: 'crevette', group: 'mer', examples: [{ jp: '海老天', kana: 'えびてん', fr: 'tempura de crevette' }] },
  { id: 'm-kai', jp: '貝', kana: 'かい', romaji: 'kai', fr: 'coquillage', group: 'mer' },
  { id: 'm-ika', jp: '烏賊', kana: 'いか', romaji: 'ika', fr: 'calmar', group: 'mer', note: 'Presque toujours écrit イカ.' },
  { id: 'm-tako', jp: '蛸', kana: 'たこ', romaji: 'tako', fr: 'poulpe', group: 'mer', note: 'Presque toujours écrit タコ.' },
  { id: 'm-shirasu', jp: 'しらす', kana: 'しらす', romaji: 'shirasu', fr: 'alevins (petits poissons blancs)', group: 'mer' },

  // ── BASES ──
  { id: 'm-gohan', jp: '飯', kana: 'めし / はん', romaji: 'meshi / han', fr: 'riz, repas', group: 'base', examples: [{ jp: 'ご飯', kana: 'ごはん', fr: 'riz blanc' }, { jp: '炊き込みご飯', kana: 'たきこみごはん', fr: 'riz cuit avec garniture' }] },
  { id: 'm-don', jp: '丼', kana: 'どん / どんぶり', romaji: 'don / donburi', fr: 'bol de riz garni', group: 'base', note: 'Kanji sentinelle : dès que tu le vois en fin de nom, c\'est un plat servi sur du riz dans un grand bol.', examples: [{ jp: '天丼', kana: 'てんどん', fr: 'riz aux tempura' }, { jp: '親子丼', kana: 'おやこどん', fr: 'riz poulet-œuf' }] },
  { id: 'm-juu', jp: '重', kana: 'じゅう', romaji: 'jū', fr: 'plat servi en boîte laquée', group: 'base', note: 'Version plus chic du 丼.', examples: [{ jp: 'うな重', kana: 'うなじゅう', fr: 'anguille sur riz en boîte' }] },
  { id: 'm-men', jp: '麺', kana: 'めん', romaji: 'men', fr: 'nouilles', group: 'base' },
  { id: 'm-soba', jp: '蕎麦', kana: 'そば', romaji: 'soba', fr: 'nouilles de sarrasin', group: 'base', examples: [{ jp: 'ざるそば', kana: 'ざるそば', fr: 'soba froides à tremper' }, { jp: 'かけそば', kana: 'かけそば', fr: 'soba en bouillon chaud' }] },
  { id: 'm-tamago', jp: '卵 / 玉子', kana: 'たまご', romaji: 'tamago', fr: 'œuf', group: 'base', note: 'Les deux écritures coexistent sur les menus.', examples: [{ jp: '玉子焼き', kana: 'たまごやき', fr: 'omelette japonaise roulée' }, { jp: '温泉卵', kana: 'おんせんたまご', fr: 'œuf mollet cuit à basse température' }] },
  { id: 'm-toufu', jp: '豆腐', kana: 'とうふ', romaji: 'tōfu', fr: 'tofu', group: 'base', examples: [{ jp: '冷奴', kana: 'ひややっこ', fr: 'tofu froid en entrée' }, { jp: '揚げ出し豆腐', kana: 'あげだしどうふ', fr: 'tofu frit en bouillon' }] },
  { id: 'm-miso', jp: '味噌', kana: 'みそ', romaji: 'miso', fr: 'miso', group: 'base' },
  { id: 'm-shiru', jp: '汁', kana: 'しる', romaji: 'shiru', fr: 'soupe, bouillon', group: 'base', examples: [{ jp: '味噌汁', kana: 'みそしる', fr: 'soupe miso' }, { jp: '豚汁', kana: 'とんじる', fr: 'soupe miso au porc et légumes' }] },
  { id: 'm-shouyu', jp: '醤油', kana: 'しょうゆ', romaji: 'shōyu', fr: 'sauce soja', group: 'base' },
  { id: 'm-shio', jp: '塩', kana: 'しお', romaji: 'shio', fr: 'sel', group: 'base', note: 'Sur un menu de ramen ou de yakitori, désigne l\'assaisonnement au sel (vs タレ, sauce sucrée).' },
  { id: 'm-tare', jp: 'タレ', kana: 'タレ', romaji: 'tare', fr: 'sauce sucrée-salée', group: 'base' },
  { id: 'm-dashi', jp: '出汁', kana: 'だし', romaji: 'dashi', fr: 'bouillon de base', group: 'base' },

  // ── LÉGUMES ──
  { id: 'm-yasai', jp: '野菜', kana: 'やさい', romaji: 'yasai', fr: 'légumes', group: 'legume', examples: [{ jp: '野菜炒め', kana: 'やさいいため', fr: 'légumes sautés' }] },
  { id: 'm-negi', jp: '葱', kana: 'ねぎ', romaji: 'negi', fr: 'ciboule', group: 'legume', note: 'Souvent en hiragana ねぎ.' },
  { id: 'm-daikon', jp: '大根', kana: 'だいこん', romaji: 'daikon', fr: 'radis blanc', group: 'legume' },
  { id: 'm-kinoko', jp: '茸', kana: 'きのこ', romaji: 'kinoko', fr: 'champignon', group: 'legume', note: 'Le plus souvent きのこ en hiragana.' },
  { id: 'm-nasu', jp: '茄子', kana: 'なす', romaji: 'nasu', fr: 'aubergine', group: 'legume' },
  { id: 'm-imo', jp: '芋', kana: 'いも', romaji: 'imo', fr: 'tubercule (patate, igname)', group: 'legume', examples: [{ jp: 'じゃがいも', kana: 'じゃがいも', fr: 'pomme de terre' }, { jp: 'さつまいも', kana: 'さつまいも', fr: 'patate douce' }] },
  { id: 'm-tsukemono', jp: '漬物', kana: 'つけもの', romaji: 'tsukemono', fr: 'légumes marinés', group: 'legume' },
  { id: 'm-nori', jp: '海苔', kana: 'のり', romaji: 'nori', fr: 'algue séchée', group: 'legume' },

  // ── CUISSONS (le cœur du décodage) ──
  { id: 'm-yaki', jp: '焼', kana: 'やき', romaji: 'yaki', fr: 'grillé, poêlé', group: 'cuisson', note: 'Le kanji le plus fréquent des menus. Retiens-le en priorité absolue.', examples: [{ jp: '塩焼き', kana: 'しおやき', fr: 'grillé au sel' }, { jp: '照り焼き', kana: 'てりやき', fr: 'grillé sauce sucrée-salée' }, { jp: '鉄板焼き', kana: 'てっぱんやき', fr: 'cuit sur plaque de fer' }] },
  { id: 'm-age', jp: '揚', kana: 'あげ', romaji: 'age', fr: 'frit', group: 'cuisson', examples: [{ jp: '唐揚げ', kana: 'からあげ', fr: 'poulet frit' }, { jp: '串揚げ', kana: 'くしあげ', fr: 'brochettes panées frites' }, { jp: '素揚げ', kana: 'すあげ', fr: 'frit sans panure' }] },
  { id: 'm-ni', jp: '煮', kana: 'に', romaji: 'ni', fr: 'mijoté dans un bouillon', group: 'cuisson', examples: [{ jp: '煮物', kana: 'にもの', fr: 'plat mijoté' }, { jp: '角煮', kana: 'かくに', fr: 'poitrine de porc braisée' }] },
  { id: 'm-mushi', jp: '蒸', kana: 'むし', romaji: 'mushi', fr: 'à la vapeur', group: 'cuisson', examples: [{ jp: '茶碗蒸し', kana: 'ちゃわんむし', fr: 'flan salé aux œufs' }] },
  { id: 'm-itame', jp: '炒', kana: 'いため', romaji: 'itame', fr: 'sauté', group: 'cuisson' },
  { id: 'm-nama', jp: '生', kana: 'なま / せい', romaji: 'nama / sei', fr: 'cru, frais', group: 'cuisson', note: 'Kanji polyvalent : 生ビール (pression), 生卵 (cru), 生ハム (jambon cru).' },
  { id: 'm-hiya', jp: '冷', kana: 'ひや / れい', romaji: 'hiya / rei', fr: 'froid', group: 'cuisson', examples: [{ jp: '冷やし中華', kana: 'ひやしちゅうか', fr: 'nouilles chinoises froides' }, { jp: '冷酒', kana: 'れいしゅ', fr: 'saké frais' }] },
  { id: 'm-atsu', jp: '温', kana: 'あつ / おん', romaji: 'atsu / on', fr: 'chaud, tiède', group: 'cuisson' },
  { id: 'm-kunsei', jp: '燻製', kana: 'くんせい', romaji: 'kunsei', fr: 'fumé', group: 'cuisson' },
  { id: 'm-ten', jp: '天', kana: 'てん', romaji: 'ten', fr: 'tempura (abréviation)', group: 'cuisson', examples: [{ jp: '天ぷら', kana: 'てんぷら', fr: 'beignets' }, { jp: '天丼', kana: 'てんどん', fr: 'tempura sur riz' }, { jp: '天そば', kana: 'てんそば', fr: 'soba avec tempura' }] },
  { id: 'm-katsu', jp: 'カツ', kana: 'カツ', romaji: 'katsu', fr: 'escalope panée', group: 'cuisson' },
  { id: 'm-kushi', jp: '串', kana: 'くし', romaji: 'kushi', fr: 'brochette', group: 'cuisson' },

  // ── STRUCTURE DE PLAT / SERVICE ──
  { id: 'm-teishoku', jp: '定食', kana: 'ていしょく', romaji: 'teishoku', fr: 'menu complet (plat + riz + soupe + pickles)', group: 'service', note: 'Le meilleur repère qualité/prix au déjeuner.' },
  { id: 'm-setto', jp: 'セット', kana: 'セット', romaji: 'setto', fr: 'formule', group: 'service' },
  { id: 'm-tanpin', jp: '単品', kana: 'たんぴん', romaji: 'tanpin', fr: 'à la carte (plat seul)', group: 'service', note: 'Opposé de セット / 定食.' },
  { id: 'm-oomori', jp: '大盛', kana: 'おおもり', romaji: 'ōmori', fr: 'grande portion', group: 'service', examples: [{ jp: '並盛', kana: 'なみもり', fr: 'portion normale' }, { jp: '特盛', kana: 'とくもり', fr: 'portion XXL' }] },
  { id: 'm-hitokuchi', jp: '一品', kana: 'いっぴん', romaji: 'ippin', fr: 'petit plat, tapas', group: 'service', note: '一品料理 : les petites assiettes d\'izakaya.' },
  { id: 'm-omakase', jp: 'お任せ', kana: 'おまかせ', romaji: 'omakase', fr: 'au choix du chef', group: 'service' },
  { id: 'm-kagentei', jp: '限定', kana: 'げんてい', romaji: 'gentei', fr: 'en quantité/durée limitée', group: 'service', examples: [{ jp: '本日限定', kana: 'ほんじつげんてい', fr: 'uniquement aujourd\'hui' }, { jp: '季節限定', kana: 'きせつげんてい', fr: 'édition de saison' }] },
  { id: 'm-honjitsu', jp: '本日', kana: 'ほんじつ', romaji: 'honjitsu', fr: 'aujourd\'hui (formel)', group: 'service', examples: [{ jp: '本日のおすすめ', kana: 'ほんじつのおすすめ', fr: 'suggestion du jour' }] },
  { id: 'm-osusume', jp: 'お勧め', kana: 'おすすめ', romaji: 'osusume', fr: 'recommandation', group: 'service' },
  { id: 'm-meibutsu', jp: '名物', kana: 'めいぶつ', romaji: 'meibutsu', fr: 'spécialité locale', group: 'service' },
  { id: 'm-jikasei', jp: '自家製', kana: 'じかせい', romaji: 'jikasei', fr: 'fait maison', group: 'service' },
  { id: 'm-zeikomi', jp: '税込', kana: 'ぜいこみ', romaji: 'zeikomi', fr: 'taxes incluses', group: 'service', note: 'Son opposé 税抜 (ぜいぬき) veut dire que le prix affiché va augmenter de 10 % à la caisse.' },
  { id: 'm-nukide', jp: '抜き', kana: 'ぬき', romaji: 'nuki', fr: 'sans (ingrédient retiré)', group: 'service', examples: [{ jp: 'サビ抜き', kana: 'サビぬき', fr: 'sans wasabi' }, { jp: 'ねぎ抜き', kana: 'ねぎぬき', fr: 'sans ciboule' }] },
  { id: 'm-karashi', jp: '辛', kana: 'から', romaji: 'kara', fr: 'piquant', group: 'service', examples: [{ jp: '激辛', kana: 'げきから', fr: 'très très piquant' }, { jp: '中辛', kana: 'ちゅうから', fr: 'moyennement piquant' }] },
  { id: 'm-mochikaeri', jp: '持ち帰り', kana: 'もちかえり', romaji: 'mochikaeri', fr: 'à emporter', group: 'service' },

  // ── BOISSONS ──
  { id: 'm-nomimono', jp: '飲み物', kana: 'のみもの', romaji: 'nomimono', fr: 'boissons (section du menu)', group: 'boisson' },
  { id: 'm-ocha', jp: 'お茶', kana: 'おちゃ', romaji: 'ocha', fr: 'thé', group: 'boisson' },
  { id: 'm-namabiiru', jp: '生ビール', kana: 'なまビール', romaji: 'nama bīru', fr: 'bière pression', group: 'boisson', examples: [{ jp: '中ジョッキ', kana: 'ちゅうジョッキ', fr: 'chope moyenne' }] },
  { id: 'm-nihonshu', jp: '日本酒', kana: 'にほんしゅ', romaji: 'nihonshu', fr: 'saké', group: 'boisson', examples: [{ jp: '熱燗', kana: 'あつかん', fr: 'saké servi chaud' }, { jp: '冷酒', kana: 'れいしゅ', fr: 'saké servi frais' }] },
  { id: 'm-shouchuu', jp: '焼酎', kana: 'しょうちゅう', romaji: 'shōchū', fr: 'eau-de-vie', group: 'boisson' },
  { id: 'm-sofutodorinku', jp: 'ソフトドリンク', kana: 'ソフトドリンク', romaji: 'sofuto dorinku', fr: 'boissons sans alcool', group: 'boisson' },
  { id: 'm-nomihoudai', jp: '飲み放題', kana: 'のみほうだい', romaji: 'nomihōdai', fr: 'boissons à volonté', group: 'boisson' },
]

export interface SampleMenu {
  id: string
  place: string
  blurb: string
  items: {
    jp: string
    kana: string
    price: string
    fr: string
    /** Comment on décompose le nom du plat */
    breakdown: string
  }[]
}

/** Menus réalistes à déchiffrer, du plus simple au plus dense. */
export const SAMPLE_MENUS: SampleMenu[] = [
  {
    id: 'gyuudon',
    place: '牛丼屋 — chaîne de bols de riz',
    blurb: 'Commande à la machine à tickets, 5 minutes de service. Ton premier repas solo idéal.',
    items: [
      { jp: '牛丼 並盛', kana: 'ぎゅうどん なみもり', price: '¥468', fr: 'bol de riz au bœuf, portion normale', breakdown: '牛 bœuf + 丼 bol de riz + 並盛 portion normale' },
      { jp: '牛丼 大盛', kana: 'ぎゅうどん おおもり', price: '¥628', fr: 'bol de riz au bœuf, grande portion', breakdown: 'même plat, 大盛 = grande portion' },
      { jp: 'チーズ牛丼', kana: 'チーズぎゅうどん', price: '¥568', fr: 'bol de bœuf au fromage', breakdown: 'チーズ fromage + 牛丼' },
      { jp: '豚汁', kana: 'とんじる', price: '¥198', fr: 'soupe miso au porc et légumes', breakdown: '豚 porc + 汁 soupe' },
      { jp: '生卵', kana: 'なまたまご', price: '¥78', fr: 'œuf cru (à casser sur le riz)', breakdown: '生 cru + 卵 œuf' },
      { jp: '味噌汁', kana: 'みそしる', price: '¥98', fr: 'soupe miso', breakdown: '味噌 miso + 汁 soupe' },
      { jp: '漬物', kana: 'つけもの', price: '¥108', fr: 'légumes marinés', breakdown: '漬 mariné + 物 chose' },
    ],
  },
  {
    id: 'ramen',
    place: 'ラーメン屋 — échoppe de ramen',
    blurb: 'Le bouillon est nommé avant le mot ラーメン. Repère-le et tu sais ce que tu commandes.',
    items: [
      { jp: '醤油ラーメン', kana: 'しょうゆラーメン', price: '¥850', fr: 'ramen au bouillon sauce soja', breakdown: '醤油 sauce soja → bouillon brun, léger' },
      { jp: '味噌ラーメン', kana: 'みそラーメン', price: '¥900', fr: 'ramen au bouillon miso', breakdown: '味噌 miso → bouillon épais, spécialité de Hokkaidō' },
      { jp: '塩ラーメン', kana: 'しおラーメン', price: '¥850', fr: 'ramen au bouillon salé clair', breakdown: '塩 sel → le plus léger des quatre' },
      { jp: '豚骨ラーメン', kana: 'とんこつラーメン', price: '¥950', fr: 'ramen au bouillon d\'os de porc', breakdown: '豚 porc + 骨 os → bouillon blanc et gras' },
      { jp: 'チャーシュー麺', kana: 'チャーシューめん', price: '¥1,150', fr: 'ramen avec supplément de porc braisé', breakdown: 'チャーシュー porc braisé + 麺 nouilles' },
      { jp: '味玉', kana: 'あじたま', price: '¥120', fr: 'œuf mariné (supplément)', breakdown: '味 goût + 玉(子) œuf → œuf mollet mariné à la sauce soja' },
      { jp: '替え玉', kana: 'かえだま', price: '¥150', fr: 'seconde portion de nouilles', breakdown: '替え remplacer + 玉 boule (de nouilles). À commander avant de finir ton bouillon.' },
      { jp: '餃子 (6個)', kana: 'ぎょうざ ろっこ', price: '¥450', fr: '6 raviolis grillés', breakdown: '餃子 raviolis + 個 compteur d\'objets' },
    ],
  },
  {
    id: 'teishoku',
    place: '食堂 — cantine, formules du midi',
    blurb: 'Chaque 定食 vient avec riz, soupe miso et pickles. Le nom ne décrit que le plat principal.',
    items: [
      { jp: '鯖の塩焼き定食', kana: 'さばのしおやきていしょく', price: '¥980', fr: 'formule maquereau grillé au sel', breakdown: '鯖 maquereau + の de + 塩 sel + 焼き grillé + 定食 formule' },
      { jp: '鶏の唐揚げ定食', kana: 'とりのからあげていしょく', price: '¥1,050', fr: 'formule poulet frit', breakdown: '鶏 poulet + 唐揚げ frit à la japonaise' },
      { jp: '豚カツ定食', kana: 'とんカツていしょく', price: '¥1,200', fr: 'formule porc pané', breakdown: '豚 porc + カツ escalope panée' },
      { jp: '生姜焼き定食', kana: 'しょうがやきていしょく', price: '¥1,000', fr: 'formule porc sauté au gingembre', breakdown: '生姜 gingembre + 焼き poêlé' },
      { jp: '野菜炒め定食', kana: 'やさいいためていしょく', price: '¥900', fr: 'formule légumes sautés', breakdown: '野菜 légumes + 炒め sauté' },
      { jp: '刺身定食', kana: 'さしみていしょく', price: '¥1,400', fr: 'formule assortiment de poisson cru', breakdown: '刺身 sashimi + 定食' },
      { jp: 'ご飯大盛り無料', kana: 'ごはんおおもりむりょう', price: '—', fr: 'riz en grande portion : gratuit', breakdown: '無料 (むりょう) = gratuit. Mention fréquente en bas de carte.' },
    ],
  },
  {
    id: 'izakaya',
    place: '居酒屋 — bistrot du soir',
    blurb: 'Petites assiettes à partager, commandées par vagues. Le menu est organisé par mode de cuisson.',
    items: [
      { jp: '枝豆', kana: 'えだまめ', price: '¥380', fr: 'fèves de soja salées', breakdown: 'L\'entrée par défaut, arrive en 30 secondes.' },
      { jp: '冷奴', kana: 'ひややっこ', price: '¥420', fr: 'tofu froid', breakdown: '冷 froid + 奴 (lecture spéciale やっこ) → bloc de tofu frais' },
      { jp: '焼き鳥 (塩/タレ)', kana: 'やきとり しお / タレ', price: '¥180/本', fr: 'brochette de poulet (au sel / en sauce)', breakdown: '本 = compteur de brochettes. On choisit 塩 sel ou タレ sauce sucrée.' },
      { jp: '出汁巻き卵', kana: 'だしまきたまご', price: '¥580', fr: 'omelette roulée au bouillon', breakdown: '出汁 bouillon + 巻き roulé + 卵 œuf' },
      { jp: '揚げ出し豆腐', kana: 'あげだしどうふ', price: '¥520', fr: 'tofu frit en bouillon', breakdown: '揚げ frit + 出し bouillon + 豆腐 tofu' },
      { jp: '鶏の唐揚げ', kana: 'とりのからあげ', price: '¥580', fr: 'poulet frit', breakdown: '唐揚げ = frit avec un enrobage de fécule' },
      { jp: '刺身盛り合わせ', kana: 'さしみもりあわせ', price: '¥1,800', fr: 'assortiment de sashimi', breakdown: '盛り合わせ (もりあわせ) = assortiment. Mot très utile.' },
      { jp: 'お通し', kana: 'おとおし', price: '¥350', fr: 'amuse-bouche imposé', breakdown: 'Facturé automatiquement par personne. Ce n\'est pas une erreur.' },
      { jp: '飲み放題 90分', kana: 'のみほうだい きゅうじゅっぷん', price: '¥1,500', fr: 'boissons à volonté, 90 minutes', breakdown: '飲み boire + 放題 à volonté + 分 minutes' },
    ],
  },
  {
    id: 'konbini',
    place: 'コンビニ — supérette',
    blurb: 'Les étiquettes que tu liras le plus souvent, souvent debout dans un rayon réfrigéré.',
    items: [
      { jp: 'おにぎり 鮭', kana: 'おにぎり さけ', price: '¥150', fr: 'boulette de riz au saumon', breakdown: 'La garniture est indiquée après おにぎり : 鮭 saumon, 梅 prune salée, ツナマヨ thon-mayo.' },
      { jp: '幕の内弁当', kana: 'まくのうちべんとう', price: '¥598', fr: 'bentō assorti classique', breakdown: '幕の内 = assortiment varié (riz + poisson + légumes + omelette)' },
      { jp: 'カツ丼', kana: 'カツどん', price: '¥498', fr: 'bol de riz au porc pané', breakdown: 'カツ pané + 丼 bol de riz' },
      { jp: '温めますか', kana: 'あたためますか', price: '—', fr: '« je le réchauffe ? »', breakdown: 'La question de caisse. Réponse : はい、お願いします ou 大丈夫です.' },
      { jp: '賞味期限', kana: 'しょうみきげん', price: '—', fr: 'date de consommation optimale', breakdown: 'À côté : 消費期限 (しょうひきげん) = date limite stricte.' },
      { jp: '税込価格', kana: 'ぜいこみかかく', price: '—', fr: 'prix taxes incluses', breakdown: 'Cherche 税込 sur l\'étiquette : c\'est le prix réel.' },
      { jp: '半額', kana: 'はんがく', price: '—', fr: 'moitié prix', breakdown: 'Autocollant apposé en fin de journée sur les bentō. Aussi 3割引 = -30 %.' },
    ],
  },
  {
    id: 'sushi',
    place: '回転寿司 — sushi sur tapis roulant',
    blurb: 'La couleur de l\'assiette donne le prix. Le nom du poisson suffit à commander.',
    items: [
      { jp: 'まぐろ', kana: 'まぐろ', price: '¥130', fr: 'thon (maigre)', breakdown: 'Le repère de base de toute carte de sushi.' },
      { jp: '中トロ', kana: 'ちゅうトロ', price: '¥280', fr: 'thon mi-gras', breakdown: 'トロ = partie grasse. 大トロ = la plus grasse et la plus chère.' },
      { jp: 'サーモン', kana: 'サーモン', price: '¥130', fr: 'saumon', breakdown: 'En katakana sur les cartes modernes, 鮭 dans les restos traditionnels.' },
      { jp: '甘えび', kana: 'あまえび', price: '¥180', fr: 'crevette douce crue', breakdown: '甘 sucré/doux + えび crevette' },
      { jp: 'えんがわ', kana: 'えんがわ', price: '¥180', fr: 'nageoire de flétan (texture croquante)', breakdown: 'Un des meilleurs rapports plaisir/prix, souvent ignoré des touristes.' },
      { jp: '玉子', kana: 'たまご', price: '¥110', fr: 'omelette sucrée sur riz', breakdown: 'Le test traditionnel de la qualité d\'un chef.' },
      { jp: 'あがり', kana: 'あがり', price: '¥0', fr: 'thé vert (jargon de sushiya)', breakdown: 'Poudre + robinet d\'eau chaude à ta place. Gratuit.' },
      { jp: 'サビ抜き', kana: 'サビぬき', price: '—', fr: 'sans wasabi', breakdown: 'À demander en commandant si tu n\'aimes pas : サビ抜きでお願いします.' },
    ],
  },
]
