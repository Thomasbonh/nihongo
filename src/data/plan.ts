import type { PlanWeek } from './types'

/** Date de départ estimée. Modifiable ici — tout le compte à rebours en dépend. */
export const TRIP_DATE = '2027-01-15'

/**
 * 24 semaines, du 3 août 2026 au 17 janvier 2027.
 * Rythme visé : 20 minutes par jour. Pas 2 heures le dimanche.
 *
 * `themes` et `dialogues` ne sont pas décoratifs : ils pilotent réellement
 * l'introduction des nouvelles cartes dans le module Réviser (voir useStore).
 */
export const PLAN: PlanWeek[] = [
  // ── PHASE 1 : fondations (août) ──
  {
    week: 1,
    start: '2026-08-03',
    title: 'Le moule de base',
    focus: 'Une seule structure : A は B です. Et savoir la transformer en question.',
    targets: [
      'Vocabulaire « Bases & politesse », priorité 1 : les 20 premières cartes',
      'Savoir se présenter à voix haute sans lire : はじめまして、トマです',
      'Dire これ / それ / あれ sans hésiter',
    ],
    grammar: ['g-desu', 'g-ka', 'g-kore'],
    themes: ['base'],
  },
  {
    week: 2,
    start: '2026-08-10',
    title: 'Demander des choses',
    focus: 'をください et お願いします. C\'est déjà de quoi acheter et commander.',
    targets: [
      'Finir « Bases & politesse » priorité 1',
      'Dialogue « Passer à la caisse d\'un konbini » écouté 5 fois, puis joué à voix haute',
      'Les nombres 1 à 10 automatiques',
    ],
    grammar: ['g-o-kudasai'],
    dialogues: ['d-konbini'],
  },
  {
    week: 3,
    start: '2026-08-17',
    title: 'Les chiffres et les prix',
    focus: 'Les tranches de 10 000 (万) et les compteurs. Le plus dur à l\'oreille, donc à attaquer tôt.',
    targets: [
      'Thème « Nombres, temps, compteurs » priorité 1 en entier',
      'Module Écoute → « Nombres & prix » : 3 séries de 10, chaque jour',
      'ひとつ / ふたつ / みっつ et ひとり / ふたり sans réfléchir',
    ],
    grammar: ['g-compteurs'],
    themes: ['nombres'],
  },
  {
    week: 4,
    start: '2026-08-24',
    title: 'Nier et refuser',
    focus: 'ません, じゃありません, et surtout 大丈夫です — le refus poli japonais.',
    targets: [
      'Vocabulaire « Bases » terminé, priorités 1 et 2',
      'Savoir refuser un sac, un réchauffage, une carte de fidélité',
      'Première révision complète du stock accumulé',
    ],
    grammar: ['g-negation', 'g-masu'],
  },
  {
    week: 5,
    start: '2026-08-31',
    title: 'Bilan de fondations',
    focus: 'Semaine sans nouveau vocabulaire. On consolide et on comble les trous.',
    targets: [
      'Zéro carte en retard dans la file de révision',
      'Module Bilan : viser 80 % sur « Bases & politesse »',
      'Test : décrire ton petit-déjeuner en 3 phrases en です/ます',
    ],
  },

  // ── PHASE 2 : lire un menu (septembre-octobre) ──
  {
    week: 6,
    start: '2026-09-07',
    title: 'Les kanji de cuisson',
    focus: '焼 揚 煮 蒸 炒 生 冷. Sept caractères qui décodent la moitié d\'un menu.',
    targets: [
      'Module Menus : groupe « Cuisson » entièrement appris',
      'Savoir dire ce que subit un aliment quand on voit 焼き ou 揚げ',
      'Vocabulaire « Aliments & plats » priorité 1 : première moitié',
    ],
    themes: ['nourriture'],
  },
  {
    week: 7,
    start: '2026-09-14',
    title: 'Viandes et poissons',
    focus: '牛 豚 鶏 魚 et les fruits de mer les plus courants.',
    targets: [
      'Groupes « Viande » et « Mer » du module Menus',
      'Savoir écarter un plat contenant ce que tu ne veux pas manger',
      'Menu d\'exemple « 牛丼屋 » déchiffré sans aide',
    ],
  },
  {
    week: 8,
    start: '2026-09-21',
    title: 'Bases et structures de plat',
    focus: '丼 定食 セット 麺 汁. Comprendre la forme d\'un plat, pas seulement ses ingrédients.',
    targets: [
      'Groupes « Base » et « Service » du module Menus',
      'Menus « ラーメン屋 » et « 食堂 » déchiffrés sans aide',
      'Savoir ce qui arrive concrètement quand tu commandes un 定食',
    ],
  },
  {
    week: 9,
    start: '2026-09-28',
    title: 'Commander pour de vrai',
    focus: 'Passer de la lecture à la parole : entrer, choisir, commander.',
    targets: [
      'Dialogues « Entrer dans un restaurant » et « Commander sans comprendre la carte » maîtrisés',
      'おすすめは何ですか et 以上です automatiques',
      'Vocabulaire « Au restaurant » priorité 1 terminé',
    ],
    grammar: ['g-wa-ga', 'g-arimasu'],
    themes: ['restaurant'],
    dialogues: ['d-resto-entrer', 'd-resto-commander'],
  },
  {
    week: 10,
    start: '2026-10-05',
    title: 'Allergies, préférences, addition',
    focus: 'Les deux moments où une erreur coûte cher : ce que tu ne peux pas manger, et payer.',
    targets: [
      'Dialogues « Signaler une allergie » et « Payer et partir »',
      '〜アレルギーがあります et 〜は入っていますか par cœur',
      'カードは使えますか réflexe avant de commander',
    ],
    grammar: ['g-tai'],
    dialogues: ['d-resto-allergie', 'd-resto-payer'],
  },
  {
    week: 11,
    start: '2026-10-12',
    title: 'Izakaya et konbini',
    focus: 'Les deux lieux où tu mangeras le plus souvent. Vocabulaire dense, enjeu faible.',
    targets: [
      'Menus « 居酒屋 », « コンビニ » et « 回転寿司 » déchiffrés',
      'Dialogue « Une soirée en izakaya »',
      'とりあえず生で prononcé sans accent français',
    ],
    dialogues: ['d-izakaya'],
  },

  // ── PHASE 3 : se déplacer et dormir (octobre-novembre) ──
  {
    week: 12,
    start: '2026-10-19',
    title: 'Gares et trains',
    focus: '駅 出口 番線 乗り換え + les types de trains. Le vocabulaire qui évite de se perdre.',
    targets: [
      'Vocabulaire « Trains & transports » priorité 1',
      'Distinguer 各駅停車 / 快速 / 急行 / 特急',
      'Savoir lire une sortie de gare : 東口 西口 南口 北口',
    ],
    grammar: ['g-particules-lieu'],
    themes: ['transport'],
  },
  {
    week: 13,
    start: '2026-10-26',
    title: 'Acheter un billet, vérifier un train',
    focus: 'Deux dialogues à haute valeur : le guichet et le quai.',
    targets: [
      'Dialogues « Acheter un billet » et « Vérifier qu\'on est dans le bon train »',
      '〜まで大人一枚お願いします automatique',
      'Module Écoute → « Nombres & prix » en mode heures : comprendre 10時03分発',
    ],
    dialogues: ['d-train-billet', 'd-train-perdu'],
  },
  {
    week: 14,
    start: '2026-11-02',
    title: 'Demander son chemin',
    focus: 'Produire la question, et surtout comprendre la réponse : まっすぐ / 右 / 左.',
    targets: [
      'Vocabulaire « Lieux & directions » priorité 1',
      'Dialogue « Demander son chemin dans la rue »',
      'ここに書いてもらえますか comme filet de sécurité',
    ],
    grammar: ['g-tekudasai'],
    themes: ['lieux'],
    dialogues: ['d-direction'],
  },
  {
    week: 15,
    start: '2026-11-09',
    title: 'Hôtel et ryokan',
    focus: 'Check-in, horaires, bains. Reconnaître 男 et 女 sans se tromper.',
    targets: [
      'Vocabulaire « Hôtel & ryokan » priorité 1 et 2',
      'Dialogue « Arriver à l\'hôtel »',
      'から〜まで pour tous les horaires',
    ],
    grammar: ['g-temoii'],
    themes: ['hotel'],
    dialogues: ['d-hotel'],
  },
  {
    week: 16,
    start: '2026-11-16',
    title: 'Acheter, essayer, détaxer',
    focus: 'Boutiques, tailles, prix, 免税. Et refuser un vendeur poliment.',
    targets: [
      'Vocabulaire « Boutiques & argent » priorité 1',
      'Dialogue « Acheter en boutique et demander la détaxe »',
      '試着してもいいですか et 見ているだけです',
    ],
    themes: ['boutique'],
    dialogues: ['d-boutique'],
  },
  {
    week: 17,
    start: '2026-11-23',
    title: 'Bilan à mi-parcours',
    focus: 'Semaine de consolidation. Aucun thème nouveau.',
    targets: [
      'Toutes les cartes priorité 1 des thèmes déjà vus : zéro retard',
      'Module Bilan sur tous les thèmes ouverts : viser 75 % partout',
      'Repérer les 20 cartes les plus ratées et les retravailler seules',
    ],
  },

  // ── PHASE 4 : converser (décembre) ──
  {
    week: 18,
    start: '2026-11-30',
    title: 'Se présenter et enchaîner',
    focus: 'Tenir cinq minutes de conversation. Poser une question en retour, pas seulement répondre.',
    targets: [
      'Vocabulaire « Conversation » priorité 1',
      'Dialogue « Se présenter et tenir une conversation »',
      'Préparer 5 réponses personnelles : ton travail, pourquoi le Japon, ce que tu aimes',
    ],
    grammar: ['g-ne-yo', 'g-mo-to'],
    themes: ['social'],
    dialogues: ['d-presentation'],
  },
  {
    week: 19,
    start: '2026-12-07',
    title: 'Sonner naturel',
    focus: 'ね, よ, そうですね, et l\'art d\'omettre le sujet.',
    targets: [
      'Retirer 私 de toutes tes phrases quand il est évident',
      'Placer ね naturellement dans 10 phrases',
      'Réagir sans réfléchir : そうですか / 本当ですか / すごい',
    ],
    grammar: ['g-omission', 'g-ga-demo'],
  },
  {
    week: 20,
    start: '2026-12-14',
    title: 'Comprendre le keigo de service',
    focus: 'Le personnel te parlera en langage ultra-poli. Décoder sans paniquer.',
    targets: [
      'Reconnaître よろしいですか / かしこまりました / 少々お待ちください',
      'Module Écoute → « Phrases » : uniquement les répliques du personnel',
      'Savoir répondre はい、お願いします ou 大丈夫です par défaut',
    ],
    grammar: ['g-keigo'],
  },
  {
    week: 21,
    start: '2026-12-21',
    title: 'Santé et imprévus',
    focus: 'Le scénario qui arrive vraiment : tomber malade en hiver, perdre quelque chose.',
    targets: [
      'Vocabulaire « Santé & urgences » priorité 1',
      'Dialogues « À la pharmacie » et « Signaler un objet perdu »',
      '〜が痛いです avec 5 parties du corps',
    ],
    themes: ['urgence'],
    dialogues: ['d-pharmacie', 'd-objet-perdu'],
  },
  {
    week: 22,
    start: '2026-12-28',
    title: 'Écoute intensive',
    focus: 'Semaine sans lecture. Uniquement de l\'audio, yeux fermés.',
    targets: [
      'Module Écoute → « Phrases » : 20 items par jour, tous thèmes',
      'Chaque dialogue écouté en entier sans regarder le texte',
      'Noter les 15 phrases encore incompréhensibles à l\'oreille',
    ],
  },

  // ── PHASE 5 : dernière ligne droite (janvier) ──
  {
    week: 23,
    start: '2027-01-04',
    title: 'Simulation complète',
    focus: 'Enchaîner une journée entière à voix haute : konbini, train, resto, hôtel.',
    targets: [
      'Rejouer les 14 dialogues d\'affilée, à voix haute, sans texte',
      'Déchiffrer les 6 menus d\'exemple en moins de 2 minutes chacun',
      'Module Bilan complet : viser 85 % sur les scénarios essentiels',
    ],
    grammar: ['g-survie'],
  },
  {
    week: 24,
    start: '2027-01-11',
    title: 'Départ',
    focus: 'Aucun nouveau contenu. Révision légère et confiance.',
    targets: [
      'Révision quotidienne courte, 10 minutes maximum',
      'Relire les notes culturelles : bains, chaussures, pourboire, お通し',
      'Installer l\'app sur ton téléphone en écran d\'accueil pour l\'avoir hors ligne',
    ],
  },
]

/** Semaine du plan correspondant à une date donnée (la première si on n'a pas commencé). */
export function currentWeek(today: string): PlanWeek {
  return PLAN.filter((w) => w.start <= today).at(-1) ?? PLAN[0]
}

/** Thèmes et dialogues cumulés jusqu'à la semaine donnée incluse. */
export function unlockedUpTo(week: number): { themes: Set<string>; dialogues: Set<string> } {
  const themes = new Set<string>()
  const dialogues = new Set<string>()
  for (const w of PLAN) {
    if (w.week > week) break
    w.themes?.forEach((t) => themes.add(t))
    w.dialogues?.forEach((d) => dialogues.add(d))
  }
  return { themes, dialogues }
}
