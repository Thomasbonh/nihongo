/**
 * Grammaire N5 complète, organisée en unités progressives.
 *
 * Différence avec le module « Grammaire » orienté voyage : celui-ci visait la
 * rentabilité immédiate en vingt fiches. Ici on couvre systématiquement le
 * programme N5, dans un ordre où chaque point ne dépend que des précédents.
 * Le recoupement entre les deux est assumé.
 */

export interface N5Point {
  id: string
  title: string
  /** Formule structurelle, affichée en évidence */
  structure: string
  summary: string
  body: string[]
  examples: { jp: string; kana: string; fr: string }[]
  pitfall?: string
}

export interface N5Unit {
  id: string
  order: number
  title: string
  blurb: string
  points: N5Point[]
}

export const N5_GRAMMAR: N5Unit[] = [
  {
    id: 'u1',
    order: 1,
    title: 'La phrase nominale',
    blurb: 'Affirmer, nier, questionner, situer dans le temps — sans aucun verbe d\'action.',
    points: [
      {
        id: 'n5-desu',
        title: 'A は B です',
        structure: '[thème] は [attribut] です',
        summary: 'La copule です relie un thème à ce qu\'on en dit.',
        body: [
          'は marque le thème : ce dont on parle. Écrit avec le kana は, il se prononce « wa » dans ce rôle — la seule irrégularité de lecture à retenir.',
          'です clôt la phrase et fonctionne comme « être ». Il ne se conjugue pas selon la personne : 学生です peut vouloir dire « je suis étudiant » ou « il est étudiant ».',
        ],
        examples: [
          { jp: '私はトマです。', kana: 'わたしはトマです。', fr: 'Je suis Thomas.' },
          { jp: 'これは水です。', kana: 'これはみずです。', fr: 'Ceci est de l\'eau.' },
          { jp: '田中さんは先生です。', kana: 'たなかさんはせんせいです。', fr: 'M. Tanaka est professeur.' },
        ],
        pitfall: 'Pas d\'article, pas de pluriel. Et jamais さん pour se désigner soi-même.',
      },
      {
        id: 'n5-dewa',
        title: 'La négation : じゃありません',
        structure: '[thème] は [attribut] じゃありません',
        summary: 'La forme négative de です.',
        body: [
          'じゃありません est la négation polie courante. ではありません est sa variante plus formelle, surtout à l\'écrit.',
        ],
        examples: [
          { jp: '私は学生じゃありません。', kana: 'わたしはがくせいじゃありません。', fr: 'Je ne suis pas étudiant.' },
          { jp: 'これは肉じゃありません。', kana: 'これはにくじゃありません。', fr: 'Ce n\'est pas de la viande.' },
        ],
      },
      {
        id: 'n5-ka',
        title: 'La question : か',
        structure: '[phrase] + か',
        summary: 'On ajoute か à la fin, sans changer l\'ordre des mots.',
        body: [
          'Aucune inversion, aucune intonation montante nécessaire. Le か suffit à marquer l\'interrogation.',
          'Pour une question ouverte, on remplace le mot inconnu par un interrogatif et on garde か. La structure ne bouge pas.',
        ],
        examples: [
          { jp: 'これは水ですか。', kana: 'これはみずですか。', fr: 'Est-ce de l\'eau ?' },
          { jp: 'トイレはどこですか。', kana: 'トイレはどこですか。', fr: 'Où sont les toilettes ?' },
          { jp: '何時ですか。', kana: 'なんじですか。', fr: 'Quelle heure est-il ?' },
        ],
      },
      {
        id: 'n5-mo',
        title: 'も — « aussi »',
        structure: '[nom] も',
        summary: 'も remplace は ou が, il ne s\'y ajoute pas.',
        body: [
          'も indique que ce qui est dit vaut également pour cet élément. Il prend la place de la particule de thème ou de sujet.',
        ],
        examples: [
          { jp: '私も行きます。', kana: 'わたしもいきます。', fr: 'Moi aussi j\'y vais.' },
          { jp: 'これも美味しいです。', kana: 'これもおいしいです。', fr: 'Celui-ci est bon aussi.' },
        ],
        pitfall: 'On ne dit jamais 私はも. も évince は.',
      },
      {
        id: 'n5-no',
        title: 'の — lien entre deux noms',
        structure: '[nom A] の [nom B]',
        summary: 'A détermine B : possession, origine, appartenance.',
        body: [
          'の relie deux noms, le premier qualifiant le second. C\'est l\'inverse du français : 私の本 = « mon livre », littéralement « moi-de-livre ».',
          'Il couvre bien plus que la possession : origine, matière, catégorie, fonction.',
        ],
        examples: [
          { jp: '私の名前', kana: 'わたしのなまえ', fr: 'mon nom' },
          { jp: '日本語の本', kana: 'にほんごのほん', fr: 'un livre de japonais' },
          { jp: '英語のメニュー', kana: 'えいごのメニュー', fr: 'un menu en anglais' },
        ],
      },
      {
        id: 'n5-kore',
        title: 'これ / それ / あれ et この / その / あの',
        structure: 'これ (seul) · この + [nom]',
        summary: 'Trois distances, et deux formes selon qu\'on suit un nom ou non.',
        body: [
          'これ près de moi, それ près de toi, あれ loin des deux. Le français n\'a que deux degrés, d\'où la confusion initiale.',
          'Devant un nom, ils deviennent この, その, あの. La forme en れ ne se place jamais directement devant un nom.',
        ],
        examples: [
          { jp: 'これをください。', kana: 'これをください。', fr: 'Je prends ceci.' },
          { jp: 'この店は安いです。', kana: 'このみせはやすいです。', fr: 'Ce magasin est bon marché.' },
          { jp: 'あれは何ですか。', kana: 'あれはなんですか。', fr: 'Qu\'est-ce que c\'est, là-bas ?' },
        ],
        pitfall: 'これ本 est faux. C\'est この本.',
      },
      {
        id: 'n5-interrogatifs',
        title: 'Les interrogatifs',
        structure: '何 / どこ / いつ / 誰 / いくら / どう / どれ',
        summary: 'Sept mots qui couvrent toutes tes questions de voyage.',
        body: [
          '何 (なに/なん) quoi, どこ où, いつ quand, 誰 (だれ) qui, いくら combien coûte, どう comment, どれ lequel.',
          '何 se lit なん devant です, じ, にん, ばん : 何ですか, 何時, 何人, 何番線.',
        ],
        examples: [
          { jp: 'いくらですか。', kana: 'いくらですか。', fr: 'Combien ça coûte ?' },
          { jp: '何番線ですか。', kana: 'なんばんせんですか。', fr: 'Quelle voie ?' },
          { jp: 'おすすめは何ですか。', kana: 'おすすめはなんですか。', fr: 'Que recommandez-vous ?' },
        ],
      },
      {
        id: 'n5-deshita',
        title: 'Le passé de です : でした',
        structure: '[attribut] でした / じゃありませんでした',
        summary: 'Un seul mot à changer pour basculer au passé.',
        body: [
          'です devient でした, et じゃありません devient じゃありませんでした.',
        ],
        examples: [
          { jp: '昨日は雨でした。', kana: 'きのうはあめでした。', fr: 'Hier il a plu.' },
          { jp: '休みじゃありませんでした。', kana: 'やすみじゃありませんでした。', fr: 'Ce n\'était pas un jour de congé.' },
        ],
      },
    ],
  },
  {
    id: 'u2',
    order: 2,
    title: 'Les verbes en ます',
    blurb: 'Une seule forme polie, quatre temps, aucune conjugaison de personne à mémoriser.',
    points: [
      {
        id: 'n5-masu',
        title: 'Les quatre formes de base',
        structure: 'ます / ません / ました / ませんでした',
        summary: 'Présent-futur, négatif, passé, passé négatif. C\'est tout.',
        body: [
          'La forme en ます est polie et utilisable avec tout le monde. Elle couvre le présent et le futur : 行きます = « je vais » ou « j\'irai ».',
          'Le japonais n\'a pas de futur grammatical distinct. Le contexte ou un mot de temps suffit.',
        ],
        examples: [
          { jp: '京都に行きます。', kana: 'きょうとにいきます。', fr: 'Je vais / j\'irai à Kyoto.' },
          { jp: '肉は食べません。', kana: 'にくはたべません。', fr: 'Je ne mange pas de viande.' },
          { jp: '昨日、寿司を食べました。', kana: 'きのう、すしをたべました。', fr: 'Hier j\'ai mangé des sushis.' },
        ],
      },
      {
        id: 'n5-wo',
        title: 'を — le complément d\'objet',
        structure: '[objet] を [verbe]',
        summary: 'Marque ce sur quoi porte l\'action.',
        body: [
          'を ne sert quasiment qu\'à cela, et se prononce « o ». À l\'oral il est très souvent omis dans les phrases courtes.',
        ],
        examples: [
          { jp: 'ビールを飲みます。', kana: 'ビールをのみます。', fr: 'Je bois de la bière.' },
          { jp: '写真を撮ります。', kana: 'しゃしんをとります。', fr: 'Je prends une photo.' },
        ],
        pitfall: 'これください suffit à l\'oral et sonne naturel : ne bloque pas sur を.',
      },
      {
        id: 'n5-ni-destination',
        title: 'に et へ — la destination',
        structure: '[lieu] に [verbe de mouvement]',
        summary: 'に marque le point d\'arrivée du mouvement.',
        body: [
          'Avec 行きます, 来ます, 帰ります, la destination se marque par に. へ est possible et légèrement plus littéraire.',
          'に marque aussi le point précis où l\'on se pose : ここに座ります.',
        ],
        examples: [
          { jp: '日本に行きます。', kana: 'にほんにいきます。', fr: 'Je vais au Japon.' },
          { jp: 'ホテルに帰ります。', kana: 'ホテルにかえります。', fr: 'Je rentre à l\'hôtel.' },
        ],
      },
      {
        id: 'n5-de-lieu',
        title: 'で — lieu de l\'action et moyen',
        structure: '[lieu] で [action] · [moyen] で',
        summary: 'Là où l\'action se déroule, ou l\'outil qui la permet.',
        body: [
          'で marque le cadre de l\'action, à distinguer de に qui marque la destination.',
          'Le même で marque le moyen : 電車で (en train), 日本語で (en japonais), カードで (par carte).',
        ],
        examples: [
          { jp: 'レストランで食べます。', kana: 'レストランでたべます。', fr: 'Je mange au restaurant.' },
          { jp: '電車で行きます。', kana: 'でんしゃでいきます。', fr: 'J\'y vais en train.' },
          { jp: 'カードで払います。', kana: 'カードではらいます。', fr: 'Je paie par carte.' },
        ],
        pitfall: 'Repère utile : に avec les verbes de mouvement, で avec les verbes d\'activité. Se tromper ne gêne pas la compréhension.',
      },
      {
        id: 'n5-kara-made',
        title: 'から et まで — de… à…',
        structure: '[A] から [B] まで',
        summary: 'Fonctionne pour l\'espace comme pour le temps.',
        body: [
          'から indique le point de départ, まで le point d\'arrivée. Les deux s\'emploient aussi séparément.',
        ],
        examples: [
          { jp: '東京から京都まで', kana: 'とうきょうからきょうとまで', fr: 'de Tokyo à Kyoto' },
          { jp: '朝食は七時から十時までです。', kana: 'ちょうしょくはしちじからじゅうじまでです。', fr: 'Le petit-déjeuner est de 7 h à 10 h.' },
          { jp: 'フランスから来ました。', kana: 'フランスからきました。', fr: 'Je viens de France.' },
        ],
      },
      {
        id: 'n5-to',
        title: 'と — avec, et',
        structure: '[nom] と [nom] · [personne] と [verbe]',
        summary: 'Énumération exhaustive entre noms, ou accompagnement.',
        body: [
          'Entre deux noms, と signifie « et » de façon exhaustive : la liste est complète.',
          'Devant un verbe, il signifie « avec » : 友達と行きます.',
        ],
        examples: [
          { jp: '寿司とラーメンが好きです。', kana: 'すしとラーメンがすきです。', fr: 'J\'aime les sushis et les ramen.' },
          { jp: '友達と行きます。', kana: 'ともだちといきます。', fr: 'J\'y vais avec un ami.' },
        ],
      },
      {
        id: 'n5-ga-sujet',
        title: 'が — le sujet, face à は',
        structure: '[sujet] が',
        summary: 'が identifie ou introduit du neuf ; は pose un thème connu.',
        body: [
          'Pour le N5, l\'essentiel est de connaître les tournures qui imposent が : 好きです, 分かります, あります / います, 痛いです, et les adjectifs de sensation.',
          'Les deux coexistent souvent : 私は日本語が分かります — 私は pose le thème, 日本語が marque ce qui est compris.',
        ],
        examples: [
          { jp: '寿司が好きです。', kana: 'すしがすきです。', fr: 'J\'aime les sushis.' },
          { jp: '頭が痛いです。', kana: 'あたまがいたいです。', fr: 'J\'ai mal à la tête.' },
          { jp: '私は日本語が少し分かります。', kana: 'わたしはにほんごがすこしわかります。', fr: 'Je comprends un peu le japonais.' },
        ],
        pitfall: 'Ne cherche pas à théoriser la nuance maintenant. Apprends les tournures à が comme des blocs.',
      },
      {
        id: 'n5-masenka',
        title: 'Proposer : ませんか et ましょう',
        structure: '[verbe]ませんか · [verbe]ましょう',
        summary: 'Inviter, puis se mettre d\'accord.',
        body: [
          'ませんか est une invitation : « et si on… ? ». C\'est la forme polie pour proposer sans imposer.',
          'ましょう exprime « faisons-le », une fois l\'accord acquis. ましょうか propose de rendre un service.',
        ],
        examples: [
          { jp: '一緒に行きませんか。', kana: 'いっしょにいきませんか。', fr: 'On y va ensemble ?' },
          { jp: '行きましょう。', kana: 'いきましょう。', fr: 'Allons-y.' },
          { jp: '手伝いましょうか。', kana: 'てつだいましょうか。', fr: 'Je vous aide ?' },
        ],
      },
    ],
  },
  {
    id: 'u3',
    order: 3,
    title: 'Existence et position',
    blurb: 'Dire ce qu\'il y a, où, et le situer par rapport à autre chose.',
    points: [
      {
        id: 'n5-arimasu',
        title: 'あります et います',
        structure: '[lieu] に [chose] が あります / います',
        summary: 'あります pour les choses, います pour les êtres vivants.',
        body: [
          'La particule に marque le lieu où quelque chose se trouve, et が le sujet dont on affirme l\'existence.',
          'あります sert aussi à exprimer la possession : アレルギーがあります, 時間がありません.',
        ],
        examples: [
          { jp: '近くにコンビニがありますか。', kana: 'ちかくにコンビニがありますか。', fr: 'Y a-t-il une supérette près d\'ici ?' },
          { jp: '英語のメニューはありますか。', kana: 'えいごのメニューはありますか。', fr: 'Avez-vous un menu en anglais ?' },
          { jp: 'ここに猫がいます。', kana: 'ここにねこがいます。', fr: 'Il y a un chat ici.' },
        ],
      },
      {
        id: 'n5-position',
        title: 'Les mots de position',
        structure: '[nom] の [上/下/中/前/後ろ/隣/間]',
        summary: 'La position se construit avec の, comme un nom.',
        body: [
          '上 dessus, 下 dessous, 中 dedans, 前 devant, 後ろ derrière, 隣 à côté, 間 entre. Ce sont des noms, donc reliés par の.',
        ],
        examples: [
          { jp: '駅の前にあります。', kana: 'えきのまえにあります。', fr: 'C\'est devant la gare.' },
          { jp: 'コンビニの隣です。', kana: 'コンビニのとなりです。', fr: 'C\'est à côté de la supérette.' },
          { jp: '二階の上です。', kana: 'にかいのうえです。', fr: 'C\'est au-dessus du deuxième étage.' },
        ],
      },
      {
        id: 'n5-ya',
        title: 'や — et (liste non exhaustive)',
        structure: '[nom] や [nom] (など)',
        summary: 'Contrairement à と, laisse entendre qu\'il y a autre chose.',
        body: [
          'や énumère quelques exemples parmi d\'autres. Souvent suivi de など (« etc. »).',
        ],
        examples: [
          { jp: '寿司やラーメンが好きです。', kana: 'すしやラーメンがすきです。', fr: 'J\'aime les sushis, les ramen, ce genre de choses.' },
          { jp: '東京や京都に行きます。', kana: 'とうきょうやきょうとにいきます。', fr: 'Je vais à Tokyo, Kyoto, entre autres.' },
        ],
      },
      {
        id: 'n5-dake',
        title: 'だけ — seulement',
        structure: '[nom] だけ',
        summary: 'Restreint à un seul élément.',
        body: ['Se place directement après le nom, et remplace souvent la particule.'],
        examples: [
          { jp: '見ているだけです。', kana: 'みているだけです。', fr: 'Je regarde seulement.' },
          { jp: '現金だけです。', kana: 'げんきんだけです。', fr: 'Espèces uniquement.' },
        ],
      },
    ],
  },
  {
    id: 'u4',
    order: 4,
    title: 'Les adjectifs',
    blurb: 'Deux familles, deux jeux de terminaisons. C\'est la principale source d\'erreurs au N5.',
    points: [
      {
        id: 'n5-adj-i',
        title: 'Les adjectifs en い',
        structure: '[adj]い です · [adj]くないです · [adj]かったです',
        summary: 'Ils se conjuguent eux-mêmes, sans passer par です.',
        body: [
          '美味しい, 高い, 寒い, 大きい. Devant un nom, ils se posent directement : 美味しいラーメン.',
          'Négation : le い devient くない. Passé : le い devient かった. です reste ensuite pour la politesse.',
        ],
        examples: [
          { jp: '美味しいです。', kana: 'おいしいです。', fr: 'C\'est délicieux.' },
          { jp: '高くないです。', kana: 'たかくないです。', fr: 'Ce n\'est pas cher.' },
          { jp: '美味しかったです。', kana: 'おいしかったです。', fr: 'C\'était délicieux.' },
        ],
        pitfall: 'いい (bon) est irrégulier : négation よくない, passé よかった.',
      },
      {
        id: 'n5-adj-na',
        title: 'Les adjectifs en な',
        structure: '[adj]な + [nom] · [adj]です · [adj]じゃありません',
        summary: 'Ils se comportent comme des noms et suivent です.',
        body: [
          '綺麗, 静か, 便利, 有名, 好き. Devant un nom, il faut intercaler な : 静かな場所.',
          'Leur négation et leur passé suivent ceux de です : 綺麗じゃありません, 綺麗でした.',
        ],
        examples: [
          { jp: '静かな場所が好きです。', kana: 'しずかなばしょがすきです。', fr: 'J\'aime les endroits calmes.' },
          { jp: 'この街は綺麗でした。', kana: 'このまちはきれいでした。', fr: 'Cette ville était belle.' },
        ],
        pitfall: '綺麗 et 嫌い finissent par い mais sont des adjectifs en な. Deux exceptions à mémoriser telles quelles.',
      },
      {
        id: 'n5-adj-kute',
        title: 'Enchaîner deux adjectifs',
        structure: '[adj い→くて] · [adj な + で]',
        summary: 'La forme de liaison diffère selon la famille.',
        body: ['Les い deviennent くて, les な prennent で.'],
        examples: [
          { jp: '安くて美味しいです。', kana: 'やすくておいしいです。', fr: 'C\'est bon marché et délicieux.' },
          { jp: '静かで綺麗な部屋', kana: 'しずかできれいなへや', fr: 'une chambre calme et belle' },
        ],
      },
      {
        id: 'n5-donna',
        title: 'どんな — quel genre de',
        structure: 'どんな + [nom]',
        summary: 'Interroge sur la nature ou la qualité.',
        body: ['Toujours suivi d\'un nom, jamais employé seul.'],
        examples: [
          { jp: 'どんな料理が好きですか。', kana: 'どんなりょうりがすきですか。', fr: 'Quel genre de cuisine aimez-vous ?' },
          { jp: 'どんな症状ですか。', kana: 'どんなしょうじょうですか。', fr: 'Quels sont vos symptômes ?' },
        ],
      },
      {
        id: 'n5-comparaison',
        title: 'Comparer : より et のほうが',
        structure: '[A] のほうが [B] より [adj]',
        summary: 'より marque le point de comparaison, のほうが met A en avant.',
        body: [
          'より signifie « comparé à ». L\'ordre des éléments est souple, c\'est la particule qui porte le sens.',
        ],
        examples: [
          { jp: '電車のほうがバスより速いです。', kana: 'でんしゃのほうがバスよりはやいです。', fr: 'Le train est plus rapide que le bus.' },
          { jp: 'こちらのほうが安いです。', kana: 'こちらのほうがやすいです。', fr: 'Celui-ci est moins cher.' },
        ],
      },
      {
        id: 'n5-ichiban',
        title: 'Le superlatif : いちばん',
        structure: '[groupe] で いちばん [adj]',
        summary: 'いちばん (一番) = « le plus », littéralement « numéro un ».',
        body: ['Le groupe de référence se marque par で.'],
        examples: [
          { jp: '日本で一番高い山です。', kana: 'にほんでいちばんたかいやまです。', fr: 'C\'est la plus haute montagne du Japon.' },
          { jp: '何が一番おすすめですか。', kana: 'なにがいちばんおすすめですか。', fr: 'Que recommandez-vous le plus ?' },
        ],
      },
      {
        id: 'n5-amari',
        title: 'とても et あまり',
        structure: 'とても [adj] · あまり [adj négatif]',
        summary: 'あまり impose une négation derrière lui.',
        body: [
          'とても renforce l\'affirmation. あまり atténue, et exige une forme négative : あまり高くないです.',
          'ぜんぜん (全然) fonctionne pareil, en plus catégorique : « pas du tout ».',
        ],
        examples: [
          { jp: 'とても美味しいです。', kana: 'とてもおいしいです。', fr: 'C\'est très bon.' },
          { jp: 'あまり辛くないです。', kana: 'あまりからくないです。', fr: 'Ce n\'est pas très épicé.' },
          { jp: '全然分かりません。', kana: 'ぜんぜんわかりません。', fr: 'Je ne comprends pas du tout.' },
        ],
        pitfall: 'あまり美味しいです est incorrect. あまり appelle toujours une négation.',
      },
    ],
  },
  {
    id: 'u5',
    order: 5,
    title: 'La forme en て',
    blurb: 'La clé qui ouvre les demandes, les permissions et le progressif. Le vrai palier du N5.',
    points: [
      {
        id: 'n5-te-form',
        title: 'Construire la forme en て',
        structure: 'ます → て / で selon la terminaison',
        summary: 'Une petite table de transformation à mémoriser une fois pour toutes.',
        body: [
          'À partir de la forme en ます : い/ち/り → って (買います → 買って) ; み/び/に → んで (飲みます → 飲んで) ; き → いて (書きます → 書いて) ; ぎ → いで ; し → して (話します → 話して).',
          'Verbes en える/いる : on retire ます et on ajoute て (食べます → 食べて, 見ます → 見て).',
          'Irréguliers : します → して, 来ます → 来て, 行きます → 行って.',
        ],
        examples: [
          { jp: '書きます → 書いて', kana: 'かきます → かいて', fr: 'écrire → en écrivant' },
          { jp: '飲みます → 飲んで', kana: 'のみます → のんで', fr: 'boire → en buvant' },
          { jp: '食べます → 食べて', kana: 'たべます → たべて', fr: 'manger → en mangeant' },
        ],
        pitfall: 'Pour le voyage, tu n\'as besoin que d\'une poignée de formes en て : 撮って, 入って, 座って, 見て, 使って, 話して, 書いて, 待って.',
      },
      {
        id: 'n5-tekudasai',
        title: '〜てください — demander une action',
        structure: '[verbe て] + ください',
        summary: 'Une requête normale, ni ordre ni supplique.',
        body: [
          'Utilisable partout dans un contexte de service. Variante plus douce : 〜てもらえますか.',
        ],
        examples: [
          { jp: 'ゆっくり話してください。', kana: 'ゆっくりはなしてください。', fr: 'Parlez lentement, s\'il vous plaît.' },
          { jp: 'ここに書いてください。', kana: 'ここにかいてください。', fr: 'Écrivez ici, s\'il vous plaît.' },
          { jp: '写真を撮ってもらえますか。', kana: 'しゃしんをとってもらえますか。', fr: 'Pourriez-vous prendre une photo ?' },
        ],
      },
      {
        id: 'n5-temoii',
        title: '〜てもいいですか — demander la permission',
        structure: '[verbe て] + もいいですか',
        summary: '« Est-ce que je peux… ? »',
        body: [
          'Littéralement « même si je fais X, c\'est bien ? ». Réponses : はい、どうぞ / すみません、ちょっと… / ご遠慮ください (refus poli mais net).',
        ],
        examples: [
          { jp: '写真を撮ってもいいですか。', kana: 'しゃしんをとってもいいですか。', fr: 'Je peux prendre une photo ?' },
          { jp: 'ここに座ってもいいですか。', kana: 'ここにすわってもいいですか。', fr: 'Je peux m\'asseoir ici ?' },
        ],
      },
      {
        id: 'n5-teimasu',
        title: '〜ています — action en cours ou état',
        structure: '[verbe て] + います',
        summary: 'Le progressif, et aussi un état résultant.',
        body: [
          'Sens premier : action en cours (今、食べています).',
          'Sens dérivé très fréquent : état résultant d\'une action passée. 予約しています = « j\'ai réservé (et ça tient toujours) », 入っています = « c\'est contenu dedans ».',
        ],
        examples: [
          { jp: '二泊予約しています。', kana: 'にはくよやくしています。', fr: 'J\'ai réservé deux nuits.' },
          { jp: 'これにエビは入っていますか。', kana: 'これにエビははいっていますか。', fr: 'Est-ce qu\'il y a des crevettes dedans ?' },
          { jp: '日本語を勉強しています。', kana: 'にほんごをべんきょうしています。', fr: 'J\'apprends le japonais.' },
        ],
      },
      {
        id: 'n5-naide',
        title: '〜ないでください — demander de ne pas faire',
        structure: '[verbe ない] + でください',
        summary: 'La négation d\'une requête.',
        body: ['On part de la forme négative sans ます : 入りません → 入らないで.'],
        examples: [
          { jp: '入らないでください。', kana: 'はいらないでください。', fr: 'N\'entrez pas, s\'il vous plaît.' },
          { jp: '心配しないでください。', kana: 'しんぱいしないでください。', fr: 'Ne vous inquiétez pas.' },
        ],
      },
      {
        id: 'n5-tekara',
        title: '〜てから — après avoir…',
        structure: '[verbe て] + から',
        summary: 'Enchaîne deux actions dans l\'ordre.',
        body: ['Insiste sur la succession : la seconde action suit la première.'],
        examples: [
          { jp: '食べてから行きます。', kana: 'たべてからいきます。', fr: 'J\'irai après avoir mangé.' },
          { jp: 'チェックインしてから出ます。', kana: 'チェックインしてからでます。', fr: 'Je sors après avoir fait le check-in.' },
        ],
      },
    ],
  },
  {
    id: 'u6',
    order: 6,
    title: 'Vouloir, pouvoir, aimer',
    blurb: 'Exprimer ses envies et ses capacités — le cœur d\'une conversation de voyage.',
    points: [
      {
        id: 'n5-tai',
        title: '〜たいです — vouloir faire',
        structure: '[verbe sans ます] + たいです',
        summary: 'Se comporte ensuite comme un adjectif en い.',
        body: [
          '行きます → 行きたいです. Négation 行きたくないです, passé 行きたかったです.',
          'Ne s\'emploie que pour soi-même. Pour autrui, on préfère 〜ませんか.',
        ],
        examples: [
          { jp: '温泉に行きたいです。', kana: 'おんせんにいきたいです。', fr: 'Je voudrais aller aux sources chaudes.' },
          { jp: 'これを食べてみたいです。', kana: 'これをたべてみたいです。', fr: 'J\'aimerais essayer ça.' },
          { jp: 'ずっと来たかったです。', kana: 'ずっときたかったです。', fr: 'J\'en rêvais depuis longtemps.' },
        ],
        pitfall: 'Ne demande pas 〜たいですか à quelqu\'un que tu vouvoies : c\'est trop direct.',
      },
      {
        id: 'n5-hoshii',
        title: 'ほしいです — vouloir un objet',
        structure: '[nom] が ほしいです',
        summary: 'Pour un objet, pas pour une action.',
        body: ['Là où たい porte sur un verbe, ほしい porte sur un nom, marqué par が.'],
        examples: [
          { jp: '袋がほしいです。', kana: 'ふくろがほしいです。', fr: 'Je voudrais un sac.' },
          { jp: '水がほしいです。', kana: 'みずがほしいです。', fr: 'Je voudrais de l\'eau.' },
        ],
      },
      {
        id: 'n5-suki',
        title: '好き / 嫌い / 上手 / 下手',
        structure: '[nom] が 好きです',
        summary: 'Quatre adjectifs en な qui imposent が.',
        body: [
          'Ce sont des adjectifs, pas des verbes : littéralement « les sushis me sont plaisants ».',
          '上手 (doué) et 下手 (maladroit) suivent la même construction.',
        ],
        examples: [
          { jp: '日本の食べ物が好きです。', kana: 'にほんのたべものがすきです。', fr: 'J\'aime la cuisine japonaise.' },
          { jp: '日本語が上手ですね。', kana: 'にほんごがじょうずですね。', fr: 'Vous parlez bien japonais !' },
        ],
        pitfall: 'On te dira 上手ですね dès trois mots. La réponse attendue est modeste : いいえ、まだまだです.',
      },
      {
        id: 'n5-dekimasu',
        title: 'できます — pouvoir, savoir faire',
        structure: '[nom] が できます',
        summary: 'Capacité ou disponibilité.',
        body: [
          'S\'emploie avec un nom : 日本語ができます. Sert aussi à demander si un service est possible : 免税できますか.',
        ],
        examples: [
          { jp: '英語ができますか。', kana: 'えいごができますか。', fr: 'Parlez-vous anglais ?' },
          { jp: '免税できますか。', kana: 'めんぜいできますか。', fr: 'La détaxe est-elle possible ?' },
          { jp: 'カードは使えますか。', kana: 'カードはつかえますか。', fr: 'Acceptez-vous la carte ?' },
        ],
      },
    ],
  },
  {
    id: 'u7',
    order: 7,
    title: 'Quantités, compteurs, approximations',
    blurb: 'Le domaine où le japonais diverge le plus du français.',
    points: [
      {
        id: 'n5-compteurs',
        title: 'Les compteurs',
        structure: '[nombre] + [compteur]',
        summary: 'Le mot change selon la nature de ce qu\'on compte.',
        body: [
          'Série générique 〜つ : ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお. Utilisable pour presque tout objet.',
          'Personnes 〜人 : ひとり, ふたり, puis régulier (さんにん).',
          'Utiles : 枚 (まい) objets plats et billets, 杯 (はい) verres et bols, 本 (ほん) objets longs, 個 (こ) petits objets, 名 (めい) personnes en langage de service.',
        ],
        examples: [
          { jp: 'これを三つください。', kana: 'これをみっつください。', fr: 'Trois de ceux-là, s\'il vous plaît.' },
          { jp: '大人二枚お願いします。', kana: 'おとなにまいおねがいします。', fr: 'Deux billets adultes, s\'il vous plaît.' },
          { jp: '生ビールを二杯。', kana: 'なまビールをにはい。', fr: 'Deux bières pression.' },
        ],
        pitfall: 'En cas de doute, 〜つ ou le chiffre avec les doigts. Un compteur imparfait ne bloque jamais une commande.',
      },
      {
        id: 'n5-goro-gurai',
        title: 'ごろ et ぐらい — environ',
        structure: '[heure] ごろ · [quantité/durée] ぐらい',
        summary: 'ごろ pour un instant, ぐらい pour une quantité ou une durée.',
        body: [
          '二時ごろ = « vers 14 h ». 二時間ぐらい = « environ deux heures ».',
          'くらい est une variante libre de ぐらい.',
        ],
        examples: [
          { jp: '二時ごろです。', kana: 'にじごろです。', fr: 'Vers 14 h.' },
          { jp: '歩いて五分ぐらいです。', kana: 'あるいてごふんぐらいです。', fr: 'Environ 5 minutes à pied.' },
        ],
      },
      {
        id: 'n5-nan-de',
        title: 'Compter les grands nombres',
        structure: '万 = 10 000',
        summary: 'Le japonais découpe par tranches de quatre chiffres, pas de trois.',
        body: [
          '30 000 se pense « 3 万 » (さんまん), pas « 30 mille ». C\'est le réflexe le plus difficile à acquérir pour comprendre un prix.',
          'Irrégularités sonores à connaître : 300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3 000 さんぜん, 8 000 はっせん.',
        ],
        examples: [
          { jp: '千二百五十円です。', kana: 'せんにひゃくごじゅうえんです。', fr: 'Cela fait 1 250 yens.' },
          { jp: '一万三千円', kana: 'いちまんさんぜんえん', fr: '13 000 yens' },
        ],
      },
    ],
  },
  {
    id: 'u8',
    order: 8,
    title: 'Le temps et la fréquence',
    blurb: 'Situer une action, dire à quelle fréquence.',
    points: [
      {
        id: 'n5-jikan-ni',
        title: 'に avec les expressions de temps',
        structure: '[heure/date] に',
        summary: 'に marque le moment précis — mais pas avec tous les mots.',
        body: [
          'に s\'emploie avec les heures, les dates, les jours de la semaine : 七時に, 月曜日に.',
          'Il ne s\'emploie PAS avec 今日, 明日, 昨日, 毎日, 今週 : ces mots se placent nus.',
        ],
        examples: [
          { jp: '七時に起きます。', kana: 'しちじにおきます。', fr: 'Je me lève à 7 h.' },
          { jp: '明日、行きます。', kana: 'あした、いきます。', fr: 'J\'y vais demain.' },
        ],
        pitfall: '明日に行きます est incorrect. Pas de に avec 明日.',
      },
      {
        id: 'n5-maeni-atode',
        title: '〜前に et 〜後で',
        structure: '[nom] の前に · [nom] の後で',
        summary: 'Avant et après, appliqués à un nom ou une action.',
        body: ['Avec un nom, on intercale の. 食事の前に = « avant le repas ».'],
        examples: [
          { jp: '食後に飲んでください。', kana: 'しょくごにのんでください。', fr: 'À prendre après les repas.' },
          { jp: '出発の前に', kana: 'しゅっぱつのまえに', fr: 'avant le départ' },
        ],
      },
      {
        id: 'n5-toki',
        title: 'とき — quand, au moment où',
        structure: '[nom] の とき · [adj]な とき',
        summary: 'Introduit une circonstance.',
        body: ['Se comporte comme un nom, relié par の après un nom.'],
        examples: [
          { jp: '子どものとき', kana: 'こどものとき', fr: 'quand j\'étais enfant' },
          { jp: '暇なとき', kana: 'ひまなとき', fr: 'quand je suis libre' },
        ],
      },
      {
        id: 'n5-frequence',
        title: 'Les adverbes de fréquence',
        structure: 'いつも / よく / ときどき / あまり / ぜんぜん',
        summary: 'Du toujours au jamais, avec deux qui exigent la négation.',
        body: [
          'いつも toujours, よく souvent, ときどき parfois. あまり (pas très) et ぜんぜん (pas du tout) imposent une forme négative.',
        ],
        examples: [
          { jp: 'よく行きます。', kana: 'よくいきます。', fr: 'J\'y vais souvent.' },
          { jp: 'ときどき飲みます。', kana: 'ときどきのみます。', fr: 'J\'en bois parfois.' },
          { jp: 'あまり食べません。', kana: 'あまりたべません。', fr: 'Je n\'en mange pas beaucoup.' },
        ],
      },
      {
        id: 'n5-mada-mou',
        title: 'まだ et もう',
        structure: 'まだ [négatif] · もう [passé]',
        summary: '« pas encore » face à « déjà ».',
        body: [
          'まだ + négatif = pas encore. もう + passé = déjà. もう + négatif = ne… plus.',
        ],
        examples: [
          { jp: 'まだ食べていません。', kana: 'まだたべていません。', fr: 'Je n\'ai pas encore mangé.' },
          { jp: 'もう食べました。', kana: 'もうたべました。', fr: 'J\'ai déjà mangé.' },
        ],
      },
    ],
  },
  {
    id: 'u9',
    order: 9,
    title: 'Relier ses phrases',
    blurb: 'Passer de phrases isolées à un discours qui s\'enchaîne.',
    points: [
      {
        id: 'n5-kara-cause',
        title: 'から — parce que',
        structure: '[cause] から、[conséquence]',
        summary: 'La cause vient d\'abord, contrairement au français.',
        body: [
          'から se place après la proposition qui explique. L\'ordre japonais est donc « cause, donc conséquence ».',
        ],
        examples: [
          { jp: '寒いから、コートを着ます。', kana: 'さむいから、コートをきます。', fr: 'Comme il fait froid, je mets un manteau.' },
          { jp: '時間がないから、行きません。', kana: 'じかんがないから、いきません。', fr: 'Je n\'y vais pas car je n\'ai pas le temps.' },
        ],
      },
      {
        id: 'n5-ga-mais',
        title: 'が et でも — mais',
        structure: '[phrase] が、[phrase] · でも、[phrase]',
        summary: 'が relie à l\'intérieur d\'une phrase, でも ouvre la suivante.',
        body: [
          'が en fin de proposition introduit une opposition. Il sert aussi à adoucir une demande : すみませんが…',
        ],
        examples: [
          { jp: '行きたいですが、時間がありません。', kana: 'いきたいですが、じかんがありません。', fr: 'Je voudrais y aller, mais je n\'ai pas le temps.' },
          { jp: '美味しいです。でも、少し辛いです。', kana: 'おいしいです。でも、すこしからいです。', fr: 'C\'est bon. Mais un peu épicé.' },
        ],
      },
      {
        id: 'n5-soshite',
        title: 'そして et それから',
        structure: 'そして / それから + [phrase]',
        summary: 'Ajouter, puis enchaîner dans le temps.',
        body: ['そして ajoute un élément, それから marque une succession.'],
        examples: [
          { jp: '東京に行きます。そして、京都に行きます。', kana: 'とうきょうにいきます。そして、きょうとにいきます。', fr: 'Je vais à Tokyo. Et à Kyoto.' },
          { jp: 'それから、どうしますか。', kana: 'それから、どうしますか。', fr: 'Et ensuite, on fait quoi ?' },
        ],
      },
      {
        id: 'n5-ne-yo',
        title: 'ね et よ — les particules finales',
        structure: '[phrase] ね / よ',
        summary: 'Ce qui sépare un manuel d\'une vraie conversation.',
        body: [
          'ね cherche l\'accord, comme « hein ? ». C\'est le liant social du japonais, à utiliser très librement.',
          'よ apporte une information que l\'autre n\'a pas. À doser : il peut sembler insistant.',
        ],
        examples: [
          { jp: '寒いですね。', kana: 'さむいですね。', fr: 'Il fait froid, hein.' },
          { jp: '美味しいですよ。', kana: 'おいしいですよ。', fr: 'C\'est bon, je t\'assure.' },
          { jp: 'そうですね。', kana: 'そうですね。', fr: 'Oui, en effet.' },
        ],
        pitfall: 'そうですね sert aussi à gagner du temps pendant qu\'on réfléchit, comme notre « alors… ».',
      },
      {
        id: 'n5-omission',
        title: 'L\'omission du sujet',
        structure: '(私は) [phrase]',
        summary: 'Plus tu en dis, moins tu sonnes naturel.',
        body: [
          'Dès que le contexte est clair, le sujet disparaît. 私 est bien plus rare que « je » en français.',
          'あなた est à éviter : il peut sonner froid. On emploie le nom + さん, ou rien.',
        ],
        examples: [
          { jp: 'これください。', kana: 'これください。', fr: '(Je prends) ceci.' },
          { jp: '分かりません。', kana: 'わかりません。', fr: '(Je) ne comprends pas.' },
          { jp: '田中さんも行きますか。', kana: 'たなかさんもいきますか。', fr: 'Vous y allez aussi, M. Tanaka ?' },
        ],
      },
    ],
  },
]

export const N5_POINT_COUNT = N5_GRAMMAR.reduce((n, u) => n + u.points.length, 0)
