/**
 * Contexte d'utilisation, caractère par caractère : où on le croise vraiment
 * et ce qu'il faut en faire. Séparé des dictionnaires pour rester lisible et
 * pour pouvoir s'étoffer sans toucher aux entrées elles-mêmes.
 *
 * Volontairement absent quand les mots d'exemple parlent d'eux-mêmes.
 */
export const KANJI_USAGE: Record<string, string> = {
  // ── Nombres, prix, quantités ──
  一: 'Partout : 一人 (seul, à l\'entrée d\'un resto), 一つ (un objet), 一番 (le plus). Un seul trait, mais le kanji le plus productif de la langue.',
  二: 'À l\'entrée d\'un restaurant, 二人です règle la question du nombre de couverts. Aussi 二階 (deuxième étage) et 二枚 (deux billets).',
  四: 'Évité à l\'oral quand il se lit シ, homophone de « mort » : les hôpitaux sautent parfois l\'étage 4. Dis よん, et よじ pour l\'heure.',
  七: 'Les deux lectures cohabitent vraiment : なな quand tu comptes, しち pour 七時. Si tu hésites, なな passe partout sauf pour les heures.',
  九: 'Piège d\'horaire : 九時 se dit くじ, pas きゅうじ. Ailleurs きゅう.',
  百: 'Sur toutes les étiquettes de prix. Retiens les trois irrégularités さんびゃく / ろっぴゃく / はっぴゃく : ce sont elles qui te feront rater un montant à l\'oreille.',
  千: 'Le billet le plus courant est le 千円 (1 000 ¥). Irrégularités さんぜん et はっせん.',
  万: 'Le réflexe le plus difficile à acquérir : 三万 se pense « 3 万 », pas « 30 mille ». Tant que tu traduis, tu perdras le fil des prix élevés.',
  円: 'Toujours en fin de montant, sur les menus comme sur les tickets. Le symbole ¥ le remplace souvent.',

  // ── Temps ──
  日: 'Trois emplois à distinguer : le jour (三日), le soleil, et le pays (日本). Sur une porte, 定休日 indique le jour de fermeture.',
  月: 'ガツ pour les mois (一月 = janvier, ton départ), ゲツ pour lundi. Le même caractère désigne la lune.',
  火: 'Mardi, mais surtout « feu » : tu le verras sur les consignes de sécurité et dans 花火 (feu d\'artifice).',
  水: 'Mercredi, et l\'eau qu\'on te sert gratuitement à table (お水). Aussi sur les robinets.',
  木: 'Jeudi, et le bois : fréquent dans les noms de plats servis sur planche et dans les enseignes traditionnelles.',
  金: 'Vendredi, mais aussi l\'argent : お金 (argent), 現金 (espèces). Si tu vois 現金のみ à l\'entrée, prévois du liquide.',
  土: 'Samedi. Aussi dans お土産 (souvenir), lecture totalement irrégulière à mémoriser telle quelle.',
  時: 'Sur tous les horaires : 何時 (quelle heure), 営業時間 (heures d\'ouverture). Les heures 4, 7 et 9 sont irrégulières.',
  分: 'Trois valeurs à relier : la minute, la partie, et « comprendre ». 分かりました vient de l\'idée de séparer, donc de distinguer, donc de saisir.',
  半: 'Sur les horaires (二時半 = 14 h 30) et en boutique (半額 = moitié prix, autocollant du soir sur les bentō).',
  今: 'Dans 今日 (aujourd\'hui) et 今 (maintenant). Utile pour demander si un service est disponible tout de suite.',
  前: 'Deux sens qui se rejoignent : devant dans l\'espace (駅の前 = devant la gare) et avant dans le temps (午前 = matin).',
  後: 'Symétrique de 前 : derrière (後ろ) et après (午後, 食後 = après le repas, mention fréquente sur les boîtes de médicaments).',
  間: 'Dans 時間 (temps, durée) et 一週間 (une semaine). Sens noyau : l\'intervalle entre deux choses.',
  毎: 'Devant une unité de temps : 毎日 (chaque jour), 毎週 (chaque semaine). Fréquent sur les panneaux d\'horaires.',

  // ── Personnes ──
  人: 'ジン pour les nationalités (フランス人), ニン pour compter (三人). C\'est le mot que tu emploieras pour dire combien vous êtes.',
  男: 'À reconnaître sans hésiter : sur les rideaux des bains publics et les portes de toilettes. Souvent en bleu — mais pas toujours, alors fie-toi au caractère.',
  女: 'Même enjeu que 男. Souvent en rouge. Dans un ryokan, les rideaux 男/女 s\'échangent parfois entre le soir et le matin : relis-les chaque fois.',
  母: 'Règle sociale importante : 母 pour parler de ta propre mère, お母さん pour celle de ton interlocuteur. L\'inverse serait maladroit.',
  父: 'Même règle que 母 : 父 pour le tien, お父さん pour celui des autres.',
  友: 'Dans 友達 (ami). Utile pour expliquer avec qui tu voyages : 友達と来ました.',

  // ── Langue, identité ──
  先: 'Sens noyau « avant » : 先生 est « celui qui est né avant », d\'où le maître. Aussi 先週 (la semaine dernière).',
  生: 'Kanji à double vie au restaurant : 生 seul veut dire cru ou non transformé. 生ビール = pression, 生卵 = œuf cru, 生ハム = jambon cru. Vérifie avant de commander si tu évites le cru.',
  学: 'Dans 学生 (étudiant) et 独学 (autodidacte) — ce dernier impressionne toujours quand on explique comment on a appris.',
  本: 'Trois emplois sans rapport apparent, tous issus de « origine » : le livre, 日本 (origine du soleil), et le compteur d\'objets longs (三本 de brochettes ou de bouteilles).',
  語: 'Suffixe universel des langues : 日本語, フランス語, 英語. Le mot le plus utile pour signaler ce que tu parles.',
  名: 'Dans 名前 (nom) mais aussi compteur de personnes en langage de service : le personnel demandera 何名様ですか, littéralement « combien d\'honorables personnes ».',
  何: 'Ton outil de question principal. Se lit なん devant で, じ, にん, ばん : 何ですか, 何時, 何人, 何番線. Sinon なに.',

  // ── Lieux, transports ──
  国: 'Dans 外国人 (étranger), qu\'on emploiera pour te désigner sans malice. Aussi 中国 (Chine).',
  店: 'Dans 店内で (« sur place »), la réponse attendue à la question de caisse au konbini, opposée à 持ち帰り (à emporter).',
  駅: 'Suffixe de tous les noms de gares. 駅員 désigne l\'agent de gare, la personne à qui demander de l\'aide en priorité.',
  会: 'Dans お会計 (l\'addition), le mot à prononcer pour demander à payer. Aussi 会社 (entreprise) et 会話 (conversation).',
  車: 'Dans 電車 (train) et 乗車券 (titre de transport). En shinkansen, ce caractère apparaît sur les deux billets à insérer ensemble.',
  電: 'Dans 電車 (train) et 電話 (téléphone). Signale toujours quelque chose d\'électrique.',
  話: 'Dans 話してください (parlez, s\'il vous plaît) et ゆっくり話してください, la phrase qui change tout quand on te parle trop vite.',
  道: 'Dans 道 (rue) — utile pour 道に迷いました, « je me suis perdu ». Aussi la « voie » spirituelle : 柔道, 書道.',
  家: 'Dans 家族 (famille). Se lit いえ ou うち selon qu\'on parle du bâtiment ou du foyer.',
  社: 'Dans 会社 (entreprise) et 神社 (sanctuaire shinto) — deux mondes, un seul caractère, celui du lieu où l\'on se rassemble.',

  // ── Verbes ──
  見: 'Dans 見てもいいですか (« je peux regarder ? ») et 見ているだけです (« je regarde seulement »), la réponse polie à un vendeur trop attentif.',
  聞: 'Deux sens : écouter, et demander. 聞いてもいいですか = « je peux vous demander quelque chose ? ». Aussi 新聞 (journal).',
  言: 'Dans もう一度言ってください (« répétez, s\'il vous plaît »). Le radical à gauche marque tout ce qui touche à la parole.',
  読: 'Dans 読めません (« je ne sais pas lire »), très utile devant un menu entièrement en kanji.',
  書: 'Ton arme secrète : ここに書いてください (« écrivez ici »). Lire un chiffre est bien plus facile que l\'entendre.',
  食: 'Le caractère des menus : 定食 (formule), 食券 (ticket-repas), 朝食 (petit-déjeuner), 食べ放題 (à volonté). Si tu ne dois en retenir qu\'un pour manger, c\'est celui-là.',
  飲: 'Dans 飲み物 (boisson) et 飲み放題 (boissons à volonté), la formule des izakaya.',
  行: 'Dans 行きたいです (« je voudrais aller ») et 旅行 (voyage). Aussi 銀行 (banque) et 急行 (train express).',
  来: 'Dans フランスから来ました (« je viens de France »), une des premières phrases que tu prononceras.',
  出: 'Dans 出口 (sortie) — à repérer en priorité dans une gare, avec 入口. Aussi 出身 (origine).',
  入: 'Dans 入口 (entrée) et surtout 入っていますか (« est-ce que ça en contient ? »), la question vitale en cas d\'allergie.',
  休: 'Dans 定休日 (jour de fermeture hebdomadaire) : à vérifier avant de traverser la ville pour un restaurant.',

  // ── Position ──
  上: 'Dans 上手 (doué) — on te dira 日本語が上手ですね dès trois mots. Réponds いいえ、まだまだです.',
  下: 'Se cache dans ください, écrit 下さい : « abaissez vers moi », donc « donnez-moi ». Aussi 地下 (sous-sol), où se trouvent les food courts des grands magasins.',
  中: 'En suffixe, signale un état en cours : 営業中 (ouvert), 準備中 (en préparation, donc fermé). Deux panneaux à distinguer avant de pousser une porte.',
  外: 'Dans 外国人 (étranger) et 外で (dehors).',
  左: 'Dans une indication de chemin, écoute-le comme un mot-clé : 左に曲がってください.',
  右: 'Même usage que 左. Si tu ne retiens que trois mots d\'une direction, retiens まっすぐ, 右, 左.',
  東: 'Dans 東京 (« capitale de l\'est ») et 東口 (sortie est). Les grandes gares se repèrent par leurs sorties cardinales — c\'est le point de rendez-vous standard.',
  西: 'Dans 西口 (sortie ouest). À Shinjuku, se tromper de sortie te fait marcher vingt minutes.',
  南: 'Dans 南口 (sortie sud).',
  北: 'Dans 北口 (sortie nord) et 北海道 (Hokkaidō).',

  // ── Adjectifs ──
  大: 'Dans 大盛り (grande portion, souvent gratuite en ramen) et 大人 (adulte, lecture irrégulière おとな) : 大人二枚 = deux billets adultes.',
  小: 'Dans 小さい (petit) — utile pour signaler qu\'un vêtement ne va pas : 少し小さいです.',
  少: 'Dans 少し (un peu) et 少々お待ちください, la formule que tu entendras à chaque caisse.',
  高: 'Un seul mot pour « haut » et « cher » : le prix est une hauteur. 高いです peut donc vouloir dire les deux, le contexte tranche.',
  安: 'Dans 安い (pas cher) et 安全 (sécurité). Sens noyau : la tranquillité.',
  新: 'Dans 新幹線 (« nouvelle ligne principale ») et 新聞 (journal, « nouvelles entendues »).',
  白: 'Utile pour décrire un objet perdu : 白い財布 (portefeuille blanc).',

  // ── Nature ──
  天: 'Sur un menu, 天 abrège 天ぷら : 天丼, 天そば. Ne le confonds pas avec le sens « ciel » de 天気.',
  気: 'Très productif : 天気 (météo), 元気 (en forme), 気をつけて (fais attention). Sens noyau : le souffle, l\'énergie.',
  雨: 'Dans les bulletins météo et 大雨 (forte pluie). En janvier tu verras plutôt 雪.',
  山: 'Dans 富士山 (mont Fuji) et d\'innombrables noms de lieux et de familles.',
  魚: 'Sur un menu, 焼き魚 (poisson grillé) est un plat de teishoku extrêmement courant.',
  鳥: 'Sur un menu, 鳥 et 鶏 s\'emploient indifféremment pour le poulet : 焼き鳥 s\'écrit avec celui-ci.',

  // ── Corps ──
  目: 'Sens dérivé essentiel : 〜目 forme les ordinaux. 二つ目の信号 = « le deuxième feu », exactement ce qu\'on te répondra quand tu demandes ta route.',
  口: 'Le sens « ouverture » est plus utile que « bouche » : toutes les sorties de gare le portent (出口, 入口, 東口).',
  手: 'Dans お手洗い (toilettes, littéralement « le lavage des mains ») et 上手 (doué). Aussi 手伝ってください (aidez-moi).',
  足: 'Deux sens : le pied, et « suffire » (足りません = ce n\'est pas assez). Utile si tu manques de monnaie.',

  // ── Hors N5 : menus ──
  焼: 'Le caractère le plus fréquent des menus japonais. Dès que tu le vois, l\'aliment est passé au grill ou à la poêle : 塩焼き (au sel), 照り焼き (sauce sucrée-salée), 焼き鳥, 焼肉.',
  揚: 'Signale une friture. 唐揚げ (poulet frit), 串揚げ (brochettes panées), 揚げ出し豆腐. Si tu évites le frit, c\'est le caractère à repérer.',
  煮: 'Mijoté dans un bouillon, donc doux et sucré-salé. 煮物, 角煮 (poitrine de porc braisée), 鯖の味噌煮.',
  蒸: 'À la vapeur. Surtout dans 茶碗蒸し, un flan salé aux œufs servi en entrée.',
  炒: 'Sauté à la poêle, style chinois. 野菜炒め est le plat de légumes par défaut d\'un食堂.',
  冷: 'Servi froid — ce qui n\'est pas toujours attendu : 冷やし中華 (nouilles froides), 冷酒 (saké frais), 冷奴 (tofu froid).',
  丼: 'Caractère sentinelle : en fin de nom, le plat arrive dans un grand bol, sur du riz. 牛丼, 天丼, 親子丼, カツ丼. Repère-le et tu sais déjà la forme de ton repas.',
  定: 'Dans 定食 (formule complète : plat + riz + soupe + pickles), le meilleur rapport qualité-prix du déjeuner. Aussi 定休日 et 指定席.',
  汁: 'Une soupe. 味噌汁 accompagne presque tout repas, 豚汁 est plus consistante.',
  味: 'Dans 味噌 et 味玉 (œuf mariné, supplément classique de ramen). Sens noyau : le goût.',
  盛: 'Indique la portion : 並盛 (normale), 大盛 (grande, souvent gratuite), 特盛 (XXL). Aussi 盛り合わせ (assortiment), mot très utile en izakaya.',
  抜: 'Permet de retirer un ingrédient : ねぎ抜き (sans ciboule), サビ抜き (sans wasabi). Se colle après l\'ingrédient. Attention, beaucoup d\'échoppes de ramen refusent toute modification.',
  税: 'Vérifie toujours : 税込 signifie que le prix affiché est le prix final, 税抜 qu\'il augmentera de 10 % à la caisse.',
  込: 'Signale ce qui est inclus : 税込 (taxes comprises), 朝食込み (petit-déjeuner compris).',
  放: 'Dans 食べ放題 et 飲み放題 : à volonté, généralement limité à 90 ou 120 minutes.',
  券: 'Dans 食券 (ticket-repas) : beaucoup de restos de ramen et de gyūdon exigent d\'acheter son ticket à la machine (券売機) avant de s\'asseoir.',
  席: 'Dans 満席 (complet) — la réponse fréquente à la porte d\'un bon restaurant — et 指定席 (place réservée).',
  屋: 'Suffixe des échoppes : ラーメン屋, 居酒屋, 八百屋. Signale un commerce spécialisé.',
  願: 'Le caractère de お願いします, la formule la plus rentable du japonais : elle transforme n\'importe quel nom en demande polie.',
  和: 'Préfixe « à la japonaise », par opposition à 洋 (occidental) : 和室 (chambre à tatami) contre 洋室 (chambre avec lit), 和食 contre 洋食.',
  温: 'Dans 温泉 (source chaude) et 温めますか (« je le réchauffe ? »), la question de caisse au konbini.',
  禁: 'Signale une interdiction : 禁煙 (non-fumeur), 撮影禁止 (photos interdites), 立入禁止 (accès interdit). À lire avant d\'agir.',
  無: 'Dans 無料 (gratuit) — mention à chercher en bas des cartes, par exemple pour le riz en grande portion.',
  乗: 'Dans 乗り換え (correspondance), le mot clé pour comprendre un itinéraire en train.',
  急: 'Dans 特急 et 急行 : des trains qui ne s\'arrêtent pas partout. Monter dans un 特急 par erreur est le piège classique du voyageur.',
  番: 'Dans 何番線 (quelle voie) : l\'information la plus critique et la plus vite annoncée sur un quai. N\'hésite pas à la faire répéter.',
  薬: 'Dans 薬局 (pharmacie). Utile au bout de quelques jours de voyage en hiver.',
  痛: 'La formule à connaître : [partie du corps] が痛いです. 頭が痛い, お腹が痛い, 喉が痛い.',
  助: 'Dans 助けて (au secours) et 助かりました (« vous m\'avez sauvé »), qui est bien plus chaleureux qu\'un simple merci.',
  忘: 'Dans 忘れ物 (objet oublié) : les bureaux d\'objets trouvés japonais sont remarquablement efficaces, ça vaut la peine de demander.',
}
