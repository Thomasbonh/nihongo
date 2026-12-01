# Nihongo — objectif Japon (janvier 2027)

> **Projet personnel.** L'application fonctionne entièrement dans le navigateur : pas de serveur, pas de compte, la progression reste en local (localStorage).

![Nihongo : l'écran du jour, avec les paquets de révision](docs/screenshot.png)

**Démo** : https://nihongo-nu-ten.vercel.app · **Stack** : React 19 · TypeScript · Vite · PWA installable et hors ligne.

- **Répétition espacée** maison (ordonnanceur testé), paquets Voyage, Kanji N5 et Écoute.
- Furigana générés automatiquement, synthèse vocale japonaise, dialogues de situation (hôtel, restaurant, gare).
- Plus de 1 000 cartes de vocabulaire et de menus, grammaire N5 en contexte, contenu vérifié par un script d'audit.

App d'apprentissage du japonais taillée pour un objectif précis : **lire les menus** et **tenir une
conversation de voyage** au Japon en janvier 2027. Point de départ supposé : hiragana et katakana déjà lus,
zéro kanji, zéro grammaire.

Vite + React + TypeScript, aucune dépendance au-delà de React. Tout tourne en local, hors ligne, sans compte
ni serveur.

## Lancer

```bash
npm install
npm run dev
```

Puis <http://localhost:5190>.

```bash
npm test            # 37 groupes d'assertions : nombres, ordonnanceur, furigana
npm run audit       # cohérence du contenu japonais (écriture ↔ lecture, références)
npm run build       # tsc --noEmit puis build de production dans dist/
npm run preview     # servir le build
npm run icons       # régénérer les icônes PWA (emprunte sharp à un projet voisin)
npm run singlefile  # un seul HTML autonome dans dist/nihongo-single.html
```

## Publier

L'app est une PWA : servie en HTTPS, elle s'installe sur l'écran d'accueil d'un téléphone
(Chrome : menu → « Ajouter à l'écran d'accueil » ; Safari : Partager → « Sur l'écran d'accueil »)
et fonctionne ensuite hors ligne grâce au service worker.

```bash
vercel login          # une seule fois, le token précédent expire
npm run deploy        # build + déploiement en production
```

`npm run singlefile` produit une variante en un seul fichier HTML, sans requête externe — pratique
pour un envoi par mail, une clé USB, ou une publication en Artifact.

**Attention à la persistance sur iOS** : Safari purge le stockage local d'un site non installé après
quelques semaines sans visite. Installer l'app sur l'écran d'accueil évite cette purge.

## Ce que contient l'app

| Module | Contenu |
| --- | --- |
| **Aujourd'hui** | Liste des paquets avec leurs compteurs, série de jours, compte à rebours, semaine du plan |
| **Réviser** | Répétition espacée (SM-2 allégé) sur deux paquets indépendants, 4 notes, raccourcis clavier |
| **Écoute** | Audio seul, choix multiple : répliques de dialogue + drill nombres/prix/heures |
| **Dialogues** | 14 situations, masquage FR/JP, et **shadowing** : écoute → répète → compare |
| **Menus** | 60 kanji/mots de menu par groupe + 6 menus réalistes à déchiffrer ligne par ligne |
| **Parler** | 14 dialogues de situation, audio, masquage français/japonais |
| **Grammaire** | 20 fiches, classées par rentabilité et non par ordre scolaire |
| **Parcours N5** | 106 kanji en 12 leçons + 50 points de grammaire en 9 unités |
| **Bilan** | Maîtrise par scénario de voyage + quiz en choix multiple |
| **Vocabulaire** | 474 entrées, 10 thèmes, 3 niveaux de priorité, recherche |
| **Plan** | 24 semaines datées, du 3 août 2026 au départ — pilote les révisions |
| **Réglages** | Romaji, synthèse vocale, quotas, suivi du plan, export/import JSON |

## Choix pédagogiques

- **Pas de romaji par défaut.** Les kana sont déjà acquis : afficher le romaji ne ferait que ralentir la
  lecture. Activable dans les réglages en cas de doute sur une prononciation.
- **Priorité 1 / 2 / 3** sur chaque mot. La priorité 1 (~200 entrées) est le socle réellement nécessaire ;
  le reste est du confort. Filtrer sur « Essentiel » est le mode par défaut recommandé si le temps manque.
- **Les kanji de cuisson avant les noms de plats.** 焼 揚 煮 蒸 炒 生 冷 permettent de décoder un plat jamais
  vu ; mémoriser des noms de plats entiers ne se généralise pas.
- **Deux sens par mot** : reconnaissance (japonais → français) introduite avant production
  (français → japonais), qui est nettement plus difficile.
- **Les répliques du personnel ne sont jamais à produire.** Le keigo commercial est en compréhension seule ;
  la forme en ます suffit à répondre partout.
- **Semaines de consolidation** (5, 17, 22) sans nouveau contenu, volontairement inscrites au plan.
- **L'ordonnanceur résiste aux séances expédiées, sans réglage à toucher.** Une note donnée en moins de
  `TRUST_THRESHOLD_MS` (1,2 s depuis l'affichage de la carte) ne peut pas reposer sur un vrai rappel : elle
  est enregistrée, mais ne fait plus grimper l'échéance que de ×1,3 au lieu de ×2,3, et n'augmente pas la
  facilité. Asymétrie volontaire : seules les **promotions** sont bridées — savoir immédiatement qu'on ne
  sait pas est une information valide, donc « Encore » et « Difficile » restent pleinement pris en compte.
  Le facteur reste > 1 pour qu'une carte réellement sue instantanément continue de mûrir : le coût d'une
  erreur de jugement est ainsi faible dans les deux sens, ce qui autorise un seuil unique et invisible.
  Sans ce garde-fou, dix « Facile » expédiés d'affilée envoyaient une carte à plus de dix ans.
- **Cartes récalcitrantes** : au-delà de `LEECH_LAPSES` (8 oublis), un plancher de 4 jours empêche une carte
  de monopoliser la séance quotidienne, et elle est signalée comme telle pendant la révision. Un « Encore »
  la ramène toujours au jour même — le plancher ne court-circuite jamais un échec.
- **Le plan pilote réellement les révisions.** Chaque semaine déclare les `themes` et `dialogues` qu'elle
  ouvre ; `useStore` n'introduit de nouvelles cartes que dans cette réserve cumulée. Sans ce garde-fou, les
  216 cartes essentielles sortaient en 18 jours et le plan n'était qu'un texte décoratif. Désactivable via
  le réglage « suivre le plan » ; si la réserve d'une semaine est épuisée, tout est rouvert automatiquement
  plutôt que de laisser l'utilisateur sans rien à apprendre.
- **Pas de test JLPT.** Le JLPT mesure de la reconnaissance sans production parlée, et ses listes divergent
  de l'objectif : 丼, 定食 et 唐揚げ, indispensables pour lire un menu, n'y figurent pas. Le module Bilan
  évalue donc des scénarios de voyage, pas un niveau de diplôme.
- **Les tests sont en choix multiple**, contrairement aux révisions. Retourner une carte et s'auto-évaluer
  laisse trop de place à l'illusion de savoir ; un bilan doit mesurer, pas flatter.
- **Réviser tient en un geste.** L'écran d'accueil ouvre sur un bouton unique qui annonce le nombre de cartes
  ET la durée estimée, puis les paquets **s'enchaînent automatiquement** quand l'un se vide. Chaque décision
  demandée avant de pouvoir apprendre est une occasion de refermer l'app : le premier écran mène à réviser,
  pas à lire un tableau de bord.
- **La durée est mesurée, pas devinée** : `pace` est une moyenne glissante du temps par carte, écrêtée à
  [1,5 s ; 20 s] pour qu'une interruption ne fausse pas l'estimation. Affichée à la minute — « 2 min 40 »
  serait une fausse précision, et l'intérêt est de montrer que l'effort demandé est petit.
- **Annulation de la dernière note.** Un faux clic ne doit pas coûter des semaines d'échéance. L'annulation
  ramène aussi sur le paquet de la carte concernée : sinon elle réapparaîtrait dans un paquet qu'on ne
  regarde pas. La pile est volatile — annuler après un rechargement n'aurait aucun sens.
- **Pas de « 0 jours d'affilée ».** Quand la série est rompue, l'app affiche le nombre de jours depuis la
  dernière séance : une information, pas un reproche.
- **Trois paquets indépendants, comme dans Anki** : `voyage`, `n5` et `ecoute`. Chacun a sa file, son quota de
  nouvelles cartes par jour (12, 6 et 4 par défaut) et ses compteurs. Réviser les kanji ne rogne jamais la
  préparation du voyage, et mettre un paquet à 0 le met en pause sans perdre la progression. Le plafond
  quotidien de révisions, lui, reste global : il protège la séance entière.
- **Six types de cartes**, chacun avec son recto et son verso propres. Deux méritent une note :
  - `trou` — grammaire en contexte ([cloze.ts](src/data/cloze.ts), 51 items). Réviser 「が」 isolément
    n'apprend rien ; devoir le produire dans 「寿司___好きです」 apprend la construction. Le trou porte
    toujours sur un élément **grammatical**, jamais sur du vocabulaire déjà couvert ailleurs, et le sens
    français de la phrase est affiché au recto : sans cet indice, plusieurs particules conviendraient et la
    carte serait injuste. Le verso explique pourquoi c'est celle-là.
  - `ecoute` — **aucun japonais visible au recto**, seulement un bouton de lecture. La compréhension orale
    entre ainsi dans le calendrier espacé au lieu de rester un module qu'on oublie d'ouvrir.
- **Shadowing** ([Speak.tsx](src/views/Speak.tsx)) : le dialogue joue une réplique, laisse une pause calibrée
  sur sa longueur pour que tu la répètes à voix haute, puis rejoue le modèle pour comparaison. Par défaut
  seules tes répliques sont enchaînées. La séquence s'appuie sur `speakAsync`, qui attend la fin réelle de
  l'énoncé — avec un garde-temps, parce que `onend` n'est pas émis par tous les navigateurs après un
  `cancel()`, ce qui figerait la séquence.
- **Navigation à deux niveaux** ([Nav.tsx](src/components/Nav.tsx)). La version précédente alignait onze
  onglets sur une rangée défilante à barre masquée : à 375 px, six d'entre eux étaient hors écran sans aucun
  indice, donc introuvables. Quatre entrées de premier niveau tiennent sur tout téléphone, et la rangée passe
  à la ligne plutôt que de défiler — `overflow-x` aurait rogné les menus déroulants.
- **Deux pistes parallèles, assumées.** La piste voyage optimise la rentabilité immédiate ; le parcours N5
  couvre systématiquement un programme. Le recoupement entre les deux modules de grammaire est voulu : ce
  sont deux angles sur la même matière, pas une duplication par négligence.
- **Les kanji N5 n'entrent en révision que leçon par leçon**, sur activation explicite depuis l'onglet
  Parcours N5. Déverser 106 caractères d'un coup rendrait la file quotidienne ingérable.
- **Les lectures s'affichent en furigana au-dessus du mot** ([Furigana.tsx](src/components/Furigana.tsx)).
  Une liste de lectures possibles par caractère ne dit pas laquelle s'applique, et répéter la lecture d'un
  groupe sur chacun de ses caractères embrouille encore plus : 日本語 affichait « にほんご » trois fois.
  Le ruby HTML résout les deux — l'annotation est portée par le groupe quand elle n'est pas répartissable,
  par chaque caractère quand elle l'est. Les furigana ne sont affichés que là où ils apprennent quelque
  chose : sur un mot à un seul kanji, la pastille de lecture suffit.
- **Lecture contextuelle des kanji** ([furigana.ts](src/lib/furigana.ts)). Afficher « 話 se lit ワ ou はな »
  ne dit pas laquelle s'applique à 話してください. Faute d'analyseur morphologique, on aligne les deux faces
  du mot : les kana de la forme écrite servent d'ancrages, et ce qui reste entre deux ancres est la lecture
  du groupe de kanji intercalé. Les groupes sont ensuite redécoupés à l'aide des lectures du dictionnaire,
  en tolérant les altérations de composition — gémination (学校 → 学=がっ) et sonorisation (出口 → 口=ぐち,
  三百 → 百=びゃく). **Aucune lecture n'est jamais fabriquée** : une lecture irrégulière comme 一人 (ひとり)
  est présentée en bloc, et un désaccord écriture/lecture n'affiche rien plutôt qu'une approximation.
- **Chaque mot est glosé caractère par caractère** ([KanjiGloss](src/components/KanjiGloss.tsx)). Quand on ne
  lit que les kana, 分かりました est opaque : la glose explique que 分 signifie « diviser », d'où « minute »
  et « distinguer », donc « comprendre ». Le dictionnaire couvre 74 % des occurrences de kanji du
  vocabulaire — les 106 du N5 seuls n'en couvraient que 26 %, d'où l'ajout de
  [kanji-extra.ts](src/data/kanji-extra.ts) (111 caractères hors N5 mais fréquents sur les menus : 丼 焼 揚
  汁 味噌…).

## Structure

```
src/
  data/
    types.ts        types partagés, thèmes
    vocab-core.ts   bases, politesse, conversation, nombres, lieux, urgences
    vocab-food.ts   restaurant (service) + aliments et plats
    vocab-travel.ts transports, hôtel, boutiques
    menu.ts         kanji de menu + 6 menus réalistes annotés
    dialogues.ts    14 dialogues de situation
    grammar.ts      20 points de grammaire
    plan.ts         24 semaines + TRIP_DATE, pilote l'ouverture des thèmes
    n5-kanji.ts     106 kanji N5 en 12 leçons + index et glose
    kanji-extra.ts  111 kanji hors N5 fréquents (menus, transports, santé)
    n5-grammar.ts   50 points de grammaire N5 en 9 unités
    cards.ts        agrégation → cartes SRS, réparties en paquets voyage / n5
  lib/
    furigana.ts     alignement écriture ↔ lecture, lecture d'un kanji en contexte
    srs.ts          moteur de répétition espacée (pur, testable)
    storage.ts      persistance localStorage + série de jours
    speech.ts       synthèse vocale ja-JP via l'API navigateur
    useStore.ts     état applicatif, file de révision du jour
  views/            un fichier par onglet
```

## Réglages à connaître

- **Date de départ** : `TRIP_DATE` dans [src/data/plan.ts](src/data/plan.ts). Tout le compte à rebours et le
  plan en dépendent.
- **Voix japonaise** : sur Windows, installer le japonais (Paramètres → Heure et langue → Langue et région →
  Ajouter une langue → 日本語, avec les fonctionnalités vocales), puis redémarrer le navigateur. Sans elle,
  les boutons ♪ restent muets ou lisent le japonais avec un accent français.
- **Progression** : stockée sous la clé `nihongo_state_v1` du localStorage, sur cet appareil et ce
  navigateur uniquement. **Il n'y a pas de synchronisation automatique entre appareils** : l'onglet Réglages
  permet d'exporter en JSON et de réimporter ailleurs, la fusion conservant toujours la carte la plus
  avancée des deux. Pour une vraie synchro, il faudrait un backend (une table Supabase suffirait).
- **Le stockage est cloisonné par domaine.** La version Vercel et la version Artifact ont donc chacune sa
  progression, sans passerelle automatique — passer de l'une à l'autre donne l'impression d'avoir tout perdu.
  Utiliser l'export/import pour transférer.
- **Deux garde-fous** ([storage.ts](src/lib/storage.ts)) : une archive automatique de l'état, tournée une
  fois par jour sous `nihongo_backup_v1` et restaurable depuis les Réglages (elle survit à une
  réinitialisation, pas à un vidage des données du site) ; et un rappel d'export sur l'accueil au-delà de
  14 jours sans sauvegarde, dès 20 cartes acquises.

## Raccourcis clavier (module Réviser)

| Touche | Action |
| --- | --- |
| `espace` | révéler la réponse, puis noter « Bien » |
| `1` `2` `3` `4` | Encore / Difficile / Bien / Facile |
| `r` | réécouter |

## Limites assumées

- Le contenu est figé dans le code : ajouter du vocabulaire se fait en éditant les fichiers `data/`.
  C'est volontaire — pas de back-office pour un usage personnel.
- Pas d'exercice de production écrite ni de reconnaissance vocale : l'objectif est de parler et de lire,
  pas d'écrire les kanji à la main.
- **Le contenu n'a pas été relu par un locuteur natif.** 474 entrées et 14 dialogues écrits d'une traite :
  à ce volume, des imprécisions sont probables, surtout sur les tournures idiomatiques.
- **Le module Écoute dépend entièrement de la synthèse vocale du système.** La prosodie et l'accent de
  hauteur d'une voix TTS sont approximatifs : c'est utile pour s'habituer au débit et aux nombres, pas pour
  modeler son accent.
- Pas de gestion des cartes récalcitrantes (*leeches*) : une carte ratée dix fois revient indéfiniment.
- Le vocabulaire couvre le registre du voyage. Il ne prépare pas à suivre une conversation entre Japonais
  ni à lire un journal, ce qui est hors périmètre pour deux semaines sur place.
