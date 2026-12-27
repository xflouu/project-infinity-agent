# Lot : black iron (`extendedcrafting:black_iron_ingot`) par une commande au ME

Écrit par la session d'étude le 27/12/2026 (lu : `pi_recipes`, `pi_blocks`, KubeJS, jars, configs ; **rien testé en jeu, stocks non relus**). Quartiers : Chimie, Magie, Crafts géants. Fiches pour le morceau 1 : `zones/chimie.md`, `zones/fonte.md`, `zones/coeur-ae2.md`.

## Besoin (vérifié sur les recettes) : 169 lingots, pas 137

| Pièce | Black iron |
|---|---|
| 2 `advanced_table` (chambre de pression), 55 chacune | 110 |
| `elite_table` : 12 composants élite (24) + 2 catalyseurs élite (18) | 42 |
| `elite_crafter` : 4 lingots + 2 composants élite (4) + 1 catalyseur redstone (9) | 17 (**oublié jusqu'ici**) |
| **Total** | **169** ; stock ≈ 24 → **145 à faire = 4 crafts** (3 en donnent 168 au total, il en manquerait 1) |

4 crafts = 192 lingots (≈ 47 de reste, pour l'Infinity 1). Débit continu visé : requester à 64, lots de 48.

## Ordre des morceaux

| # | Morceau | Décision du joueur ? | Commande de contrôle |
|---|---|---|---|
| 1 | HDPE automatique | **non** | 4 `mekanism:hdpe_sheet` |
| 2 | `wyvern_core` sans geste (poudre de draconium → lingot) | **non** | 1 `draconicevolution:wyvern_core` |
| 3 | Chambre de pression autonome (tables avancées) | **non** | 1 `extendedcrafting:advanced_table` (quand le black iron est là) |
| 4 | Autel palier 3 + Virtual Sacrificer → ardoises | accordé : amorçage à la dague jusqu'à 90 000 LP, une fois (27/12) | 1 `kubejs:compressed_slate` |
| 5 | Patron black iron + requester | non (attend 1, 2, 4) | **48 `extendedcrafting:black_iron_ingot`** |

## Arbre de la recette retenue (pour 48)

Table 3×3 (`kubejs_materials.js:410`, matrice) : 4 `compressed_slate` + 4 `hdpe_sheet` + 1 `wyvern_core`.

| Matière | Vient de | Source continue ? |
|---|---|---|
| `compressed_slate` ×4 | autel palier 2+ : 1 `compressium:stone_1` (9 pierres), 9 000 LP | pierre : oui (~60/s). **LP : non** (morceau 4) |
| `hdpe_sheet` ×4 | 12 granulés ← 12 substrats ← 24 bio fuel (≈ 4 pains) + H2, O2, eau | bio fuel : oui (pain au requester → factory 8210,68,8045). Gaz : non (morceau 1) |
| `wyvern_core` ×1 | 1 nether star + 4 `draconium_core` + 4 lingots de draconium (patron présent) | étoile : chaîne wither HNN, oui. Draconium : ci-dessous |
| 20 lingots de draconium, 16 or, 4 diamants | poudre du tamis T3 n° 2 (end stone broyée, 10 %) → four | tamis en place, **arrêté sur le seuil d'azure silver** ; patron du four non confirmé |

## Comparaison

**Recette du black iron** (cherché : `remove_recipes.js`, tout KubeJS, `pi_recipes`, quêtes)

| Voie | Débit par machine | Coût et énergie | Entrées, déjà automatiques ? | Tourne sans geste ? | Source |
|---|---|---|---|---|---|
| **A. Table 3×3, 48 lingots** | limité par les LP (tableau suivant) | 36 000 LP, 4 HDPE, 1 wyvern core (1 étoile) | après les morceaux 1, 2, 4 | oui (matrice) | lu |
| B. Ender Crafter, 4 blocs = 36 | non lu | 2 ardoises comp. + 36 enderium + 9 redstone renforcée (Flux Crafter, 2+ étoiles) + 18 void renforcés | plomb à 0, perles sans source montée | non : deux tables neuves, remplissage case par case non garanti | lu `add_ender_crafting.js` |
| C. Ender Crafter, 4 lingots | non lu | 2 `blankrune` + 4 enderium + 1 redstone renforcée + 2 cristaux void renforcés | idem | idem | lu |

**Ardoises (LP)**

| Voie | Débit | Coût et énergie | Tourne sans geste ? | Source |
|---|---|---|---|---|
| **A. Virtual Sacrificer** (`sanguine_networks`) + modèle **dragon Self Aware** (choix du joueur) + `end_prediction` (×2,25, 50 opérations) | **405 LP / 250 ticks = 32 LP/s** sans runes de sacrifice ; 58 LP/s avec 8 ; 123 LP/s avec 28 | 75 000 FE/t ; ~8 prédictions pour 4 crafts (5 067 au ME) | **oui** après un amorçage | valeurs du pack `add_blood.js`, code du mod |
| B. Fire Attuned : 6 lingots de terrasteel → 30 000 LP | 30 000 / 40 ticks | 150 000 FE ; 22 terrasteel pour 4 crafts, terrasteel pas automatisé | non aujourd'hui | lu `fire_attuned_recipes_1.js` |
| C. Rituel Well of Suffering + mobs | non chiffré | palier 3 aussi, mobs (TPS) | oui | recettes BM |
| D. Dague à la main | ~58 LP/s | 144 000 LP pour 4 crafts | **non, interdit** | testé |

**Amorçage sans dague ou presque** (replis et suite ; lu le 27/12, rien testé. Méthode de l'orbe : morceau 4)
- **A. Dague + orbe faible non liée** : ~70 000 LP, ≈ 20 min. Retenue.
- **B. Dague + 8 runes de capacité** : ~140 000 LP, **au-dessus des 90 000 accordés**.
- **C. Fire Attuned (en place) → `life_essence_fluid` au tuyau** : 0 coup, mais le tampon de l'autel ne passe que 20 LP/s (~1 h). Il faut 3 crafts = 18 terrasteel, structure inchangée (port fluide de sortie et port d'entrée objets à rebrancher). Terrasteel : plaque d'agglomération (runes eau, feu, terre, air et mana, 3 blocs de lapis, blocs de manasteel), puis lingot de manasteel + perle + diamant de mana + 500 000 mana ; aucun producteur de mana monté (~9 M). Ensuite utile aux graines Mystical Agriculture, à la singularité ultime et au `gaia_ingot` : à faire avec ces lots, pas pour l'amorçage.
- **D. Autres voies** : aucune. Une seule recette pour l'orbe, le `reagentbinding`, la dague de sacrifice et le sacrificateur (KubeJS et jars) ; sac de butin Blood Magic (`blood_magic_loot_bag.snbt`, ardoise imprégnée) donné par aucune quête ; les quêtes Blood Magic demandent ces objets sans les donner ; Well of Suffering demande aussi des orbes.
- Runes d'auto-sacrifice : +10 % par coup, mais 3 000 LP de plus chacune et une orbe d'apprenti : pas rentable ici.

**HDPE** (seule chaîne : Mekanism ; jar + `pi_recipes`)

| Voie | Débit (2 PRC) | Coût | Tourne sans geste ? |
|---|---|---|---|
| **A. 2 bio fuel → substrat → granulé, gaz en tuyaux directs** | ~150 plaques/h (calculé, sans cartes) | 6 bio fuel par plaque | oui |
| B. A + multiplication du substrat (1 + 200 eau + 100 éthène → 8, 400 ticks) | plus lent, 3e PRC | ~8× moins de bio fuel, patron en boucle à amorcer | oui, plus fragile |
| C. A avec H2 et O2 en patrons chimiques depuis le ME | idem A | séparateur + seuil AE2 en plus | oui, plus de pièces |

**Draconium** : A. tamis end stone en place (16 poudres par cycle à 10 %, 80 poudres ≈ 800 end stone broyées, quelques dizaines de secondes) **retenu** ; B. minerai `overworld_draconium_ore` au Void Miner T9 : hors d'atteinte ; C. modèle HNN dragon : ne donne que souffle et œuf. **Nether star** : seule voie montée = HNN wither (~1 prédiction / 85 s, calculé).

**Pression** : A. **module manomètre** (`pressure_gauge_module`) qui coupe le compresseur par redstone : 1 pièce, **retenu** (à tester) ; B. Flux Compressor + module régulateur : PCB et plusieurs pièces à monter ; C. charbon en continu, la `security_upgrade` évacue : gaspille et tourne sans fin, repli seulement.

**Retenue** : recette A, LP A, HDPE A. **Plus tard** : 28 runes de sacrifice (×3,8), 2e sacrificateur sur le même autel si un 2e modèle existe (à tester).

**Temps pour les 145 lingots, usines posées** (calculé) : 144 000 LP → **≈ 1 h 15** sans runes de sacrifice, ≈ 40 min avec 8, ≈ 20 min avec 28 ; 16 HDPE ≈ 5 min en parallèle ; 4 wyvern cores en quelques minutes si 4 étoiles hors réserve.

## Usine

| Étape | Machine et position | Entrée amenée par | Sortie rangée par | Arrêt au seuil |
|---|---|---|---|---|
| Bio fuel | factory 8210,68,8045 (en place) | patron pain → 7 bio fuel | en place | à la commande |
| Gaz H2 + O2 | séparateur électrolytique **8177,69,8073** | tuyau d'eau | H2 direct dans PRC A ; O2 par tube vers PRC B | H2 « idle » (s'arrête plein) |
| Substrat | PRC A **8178,69,8073** | fournisseur 8178,69,8074 (bio fuel) ; eau et H2 en direct | substrat → fournisseur ; éthène → condenseur | à la commande |
| Éthène liquide | condenseur rotatif 8179,69,8073 (en place, mode gaz → liquide) | PRC A | PRC B | cuve pleine ; surplus au réservoir « dump excess » 8178,69,8072 |
| Granulé | PRC B **8180,69,8073** | fournisseur 8180,69,8074 (substrat) | le fournisseur | à la commande |
| Plaque | enrichissement 8176,68,8051 (en place) | fournisseur 8176,68,8052 : patron 3 granulés → 1 plaque | en place | à la commande |
| Draconium | tamis T3 n° 2, puis four 8207,68,8045 | export en place ; patron poudre → lingot | ME | émetteur sur la poudre |
| Wyvern core | matrice | ME | matrice | à la commande |
| Étoile | chaîne wither HNN (en place) | — | ME | sa limite |
| Pierre compressée | matrice (9 pierres) | ME | matrice | à la commande |
| Ardoise compressée | autel 8167,69,7989 | fournisseur 8166,69,7989 | bus d'import 8168,69,7989, filtre `compressed_slate` | à la commande |
| LP | Virtual Sacrificer 8171,68,7989 (lié à l'autel à la clé `sanguine_networks:wrench`) | modèle + `end_prediction` par bus | — | **s'arrête seul** quand l'autel est plein |
| Black iron | matrice | ME | matrice | requester 64, lots de 48 |

- Commande de contrôle (lot entier) : **48 `extendedcrafting:black_iron_ingot`**, sans geste.
- Gestes manuels restants : pose des blocs et réglages de faces ; amorçage unique du morceau 4 (dague + objets posés à la main à l'autel et à la table d'alchimie), accordé par le joueur jusqu'à 90 000 LP.

## Emplacement

- Case de la maquette : Chimie, lot « HDPE » (x8176-8180, z8073, déduit) ; Magie, lot « Autel Blood Magic » x8159-8175 z7981-7997 (autel déjà dessus, fournisseur ouest et import est comme sur la maquette).
- Agrandissement : HDPE : cartes de vitesse dans les machines en place, puis PRC de multiplication à la suite ; autel : le palier 3 tient en 7×7, la place du palier 5 (17×17) reste libre.
- À démonter et nettoyer : morceau 3 : levier 8178,68,8068 (remplacé par le manomètre). Rien d'autre.

## Pose

### Morceau 1 : HDPE (aucune décision)

**Relu par la chef sur la carte le 27/12** : x8177, z8072 et z8074 libres en x8177-8180 ; PRC, condenseur et points de flux conformes. **Le câble y66 z8075 s'arrête à x8181** : le prolonger jusqu'à x8178. Déjà en place et à garder : la tour de sodium et son séparateur 8189,69,8074, le fournisseur 8183,68,8075. Au ME : blé 14 370, pain 269, 36 tuyaux basiques, 1 réservoir basique, câble 73 ; bio fuel, HDPE et cartes de vitesse 0.
**Volume** : le SPS en demandera ~800 plaques, le black iron 16. Requester à **256** (et non 32), par lots de 16 ; mesurer le débit, et mettre des cartes de vitesse si c'est sous 150 plaques/h (le joueur veut qu'on agrandisse les goulots).

Lu en jeu le 27/12 : PRC 8178 et 8180,69,8073, condenseur 8179,69, points de flux dessous (y68). Aucun tuyau ni fournisseur : tout était rempli à la main. Chunk z8064-8079 non confirmé forcé : rester dans le quartier.

1. **Disposition** (sud = +z) :
   - Séparateur 8177,69,8073, point de flux 8177,68,8073 (casser le sol si besoin, refermer autour).
   - Fournisseurs ME 8178,69,8074 et 8180,69,8074, mode bloquant. Câble ME y66 z8075 (en place, sans usage) ; montées droites y67-69 en 8178 et 8180,z8075.
   - PRC A : ouest = entrée gaz (H2) ; haut = entrée fluide (eau) ; sud = objets entrée/sortie + éjection ; est et nord = sortie gaz + éjection ; **le reste sur « rien »**.
   - PRC B : haut = entrée gaz (O2) ; ouest = entrée fluide (éthène) ; sud = objets entrée/sortie + éjection ; le reste sur « rien ».
   - Condenseur : gaz pris à l'ouest, liquide rendu à l'est.
   - Eau : tuyau mécanique depuis celui de 8187,70,8075, à y70 z8075 jusqu'en 8178, puis 8178,70,8074 → 8178,70,8073 (dessus de A) ; branche 8177,70,8074 → 8177,70,8073 (dessus du séparateur). Rien au-dessus de B ni du condenseur.
   - O2 : tube pressurisé depuis la face nord du séparateur : 8177,69,8072 → 8177,70,8072 → 8178-8180,70,8072 → 8180,70,8073. Couper au configurateur tout raccord autre que ces deux bouts.
   - Réservoir chimique basique 8178,69,8072, réglé « dump excess ».
   - Séparateur : sortie H2 à l'est + éjection (« idle »), O2 au nord + éjection (« dump excess »).
2. **Objets** (lire le stock, encoder ce qui manque) : 1 `mekanism:electrolytic_separator`, 1 `mekanism:basic_chemical_tank`, ~14 `basic_mechanical_pipe`, ~6 `basic_pressurized_tube`, 2 `ae2:pattern_provider`, ~8 câbles ME, 1 point de flux, 3 patrons vierges, configurateur.
3. **Ordre et retour arrière** : a. `pi_blocks` : z8072, z8074, z8075 libres. b. Séparateur, eau, vérifier les deux gaz. c. Tubes, faces, réservoir. d. Câbles, fournisseurs. e. Patrons : 2 `bio_fuel` → 1 `substrate` (A) ; 1 `substrate` → 1 `hdpe_pellet` (B) ; 3 `hdpe_pellet` → 1 `hdpe_sheet` (8176,68,8052). Sortie pas encore connue de l'encodeur : voir « sortie factice » (`recherches.md`). f. Ligne requester 2 : `hdpe_sheet` 256, lots de 16. Repli : retirer les blocs neufs, les deux PRC et le condenseur restent.
4. **Fini quand** : **4 `mekanism:hdpe_sheet`** commandées arrivent sans geste, deux fois de suite (la 2e prouve que l'éthène ne bouche rien) ; sol refermé ; séparateur à l'arrêt au repos.

### Morceau 2 : wyvern core

Lire au ME poudre et lingots de draconium, et les étoiles (**réserve de 6 intouchable**). Patron four : 1 `draconium_dust` → 1 `draconium_ingot` (fournisseur 8208 plein : amélioration d'extension du `plans/mineur-t7.md` M1). Si la poudre < 80 : 2e émetteur « poudre < 128 » à côté de l'export 8210,69,8091 (le bus sort dès qu'un des deux signale), et vérifier d'où vient l'end stone du crusher (source continue **non vérifiée**). Vérifier que la prédiction wither devient une étoile toute seule. Contrôle : 1 `wyvern_core`.

### Morceau 3 : chambre de pression

Module manomètre sur le tube 8179,69,8067, réglé pour émettre à ≥ 4,2 bar ; compresseur 8178,69,8067 en mode « marche sans signal » ; bus à charbon toujours actif. **Tester levier en main, sans dépasser 4,5 bar**, la `security_upgrade` en place. Ne retirer le levier qu'après un arrêt vu. Vérifier que le manomètre émet bien vers le compresseur. Vérifier aussi les patrons d'ardoise et de composants de black iron (`advanced_table` en demande 26 ardoises).

### Morceau 4 : ardoises (autorisé)

**Relu par la chef le 27/12** : autel 8167,69,7989 et ses 8 runes conformes, y67 en pierre lisse et rien d'autre dans x8159-8175 z7981-7997 (4 pierres lumineuses aux coins du lot). Câble y66 z7978, x8167-8175. Au ME : 1 dague d'amorçage, 1 orbe faible, 15 moutons cuits, 5 pierres lumineuses, 10 134 `end_prediction` ; aucune ardoise, rune, clé ni table d'alchimie.
**Avant le premier coup de dague** : palier de l'autel lu, total de sang recalculé avec les vraies recettes, tous les objets sauf ceux qui sortent de l'autel en main ou au ME, assez de nourriture pour ~340 coups. Total au-dessus de 90 000 LP, ou un objet sans voie : ne pas commencer, prévenir la chef.

**Limites (joueur : « Oui, une seule fois »)** : un seul amorçage à la dague. Le joueur a accepté 68 000 LP ; **rien au-delà sans son nouvel accord** (70 000 si une 2e orbe faible est nécessaire, ≈ 140 000 en repli B). Lire d'abord le sang de l'autel et préparer **tous** les objets. Vie toujours ≥ 16.
**Modèle** : ne pas retirer celui de la chambre dragon. S'il n'y en a pas d'autre Self Aware, mettre l'enderman Advanced du ME (65 LP par opération, 15 000 FE/t) en attendant, et poser la question au joueur dans le rapport.

#### Amorçage : comparaison (lu dans le code et les recettes le 27/12, rien testé)

L'orbe de magicien (25 000 LP, 400 LP/s) est obligatoire : `reagentbinding` la demande (table d'alchimie, palier d'orbe 3), il n'a qu'une recette, et le sacrificateur en veut 2. Cuve sans rune = 10 000.

| Voie | Dague | Pièces en plus | Durée | Risque | Verdict |
|---|---|---|---|---|---|
| **A. Dague + orbe faible NON liée en objet provisoire** | **70 000 LP** (68 000 si l'orbe du ME n'est pas liée) | 1 orbe faible (1 diamant) | ≈ 20 min, ~350 coups | 4 échanges à la main (voir ci-dessous) | **recommandée** |
| B. Dague + 8 runes de capacité | ≈ 140 000 LP | 8 ardoises imprégnées, 8 seaux ; cuve 26 000 (+20 % par rune, supposé) | ≈ 40 min, ~700 coups | aucun échange | repli si A échoue au test |
| C. Fire Attuned T1 (en place) : `life_essence_fluid` au tuyau | 0 | ~18 `terrasteel_ingot` (6 → 30 000 mB, 150 000 FE, 40 ticks) | ~1 h de remplissage + la chaîne Botania | mêmes échanges qu'en A | écartée |
| D. Autre source de LP ou d'objets | — | — | — | — | rien : Well of Suffering demande aussi des orbes ; le sac de butin Blood Magic (ardoise imprégnée) n'est donné par aucune quête ; aucune quête ne donne ces objets ; Woot demande des matériaux bien plus tardifs |

- **Tuyau (C)** : l'autel accepte le fluide, mais il entre dans un tampon vidé vers la cuve à **20 LP/s** (×1,2 par rune de dislocation). Un seau passe par le même tampon.
- **Terrasteel (C)** : plaque d'agglomération (4 runes élémentaires à l'autel runique + rune de mana, 3 lapis, blocs de manasteel), puis lingot manasteel + perle + diamant de mana + 500 000 mana. Il n'y a que la marguerite et un diffuseur à la main (`zones/ile.md`), aucun producteur de mana : ~9 M de mana. Le terrasteel servira plus tard (graines, outils), pas assez pour le faire maintenant.
- **Recul confirmé** : cuve vide avec l'objet posé, la progression perd 400 LP/s (orbe). La méthode « retirer le bloc à cuve vide » ne marche **pas** : au remplissage, l'autel relance son cycle sans objet et remet la progression à 0.

#### Méthode A

1. Fabriquer une 2e orbe faible **avant** (ou vérifier que celle du ME n'est pas liée) et **ne jamais faire clic droit avec elle en l'air** (cela la lie).
2. Remplir la cuve à 10 000, poser le bloc d'or.
3. **Avant** que la cuve soit vide (≈ 22 s sur 25, il doit rester du sang) : retirer le bloc à main vide et poser aussitôt l'orbe non liée (les deux clics dans un seul `pi_run`). Elle garde la progression et ne prend rien.
4. Remplir, puis échanger de même l'orbe contre le bloc d'or. Trois tournées, quatre échanges.
5. **Test sans surcoût d'abord** : faire la première ardoise renforcée en deux moitiés avec cet échange. Si elle ne sort pas après les 2 000 LP, passer en B (accord du joueur nécessaire).
- Risque restant : le cycle périodique (toutes les 5 s) tombant entre les deux clics remet la progression à 0 : quelques % par échange. Dans ce cas, s'arrêter et le dire.
- Total : 20 runes (20 000), 2e orbe (2 000), table (1 000), clé (1 000), dague de sacrifice (3 000), orbe de magicien (25 000), 2 imprégnées (16 000), réseau pour 2 `reagentbinding` (2 000). Vie ≥ 16, mouton cuit.
- Palier 3 (à vérifier au guide en jeu) : 20 runes à y67 en lignes de 5 à 3 blocs de l'autel (remplacent le sol), 4 piliers y68-69 aux coins (±3, ±3), pierre lumineuse à y70.
- Branchement : montée ME 8165,66-69,7989 → fournisseur 8166,69,7989 ; montée 8169,66-69,7989 → câble 8168,69,7989 avec bus d'import face ouest. Câble y66 à prolonger depuis z7978, x8167. Ces positions ne prennent aucune place de rune.
- Sacrificateur 8171,68,7989 avec point de flux (**limite ≥ 75 000 FE/t**) ; `end_prediction` par bus d'export. Lu dans le code : sans place dans l'autel, ni énergie ni progression ; un catalyseur n'est usé que par une opération finie. Aucun émetteur nécessaire. Il n'exige pas le palier 3 pour tourner, seulement pour être fabriqué.
- Ensuite, sans geste : runes de sacrifice par patrons à ce même autel, à la place des runes vierges (+10 % chacune).
- Modèle : **dragon Self Aware** (joueur, 27/12). Lire d'abord lequel est disponible : s'il n'y en a qu'un, c'est sans doute celui de la chambre dragon 8203,68,8014 (`zones/mobs.md`, palier non lu) et l'enlever arrête œufs et souffle (stocks le 26/12 : 98 et 1 382).
- Chunk x8160-8175 z7984-7999 non forcé.

### Morceau 5

Patron 3×3 dans la matrice, ligne requester `black_iron_ingot` 64 (lots de 48). Contrôle : 48 lingots. Puis commander les 4 crafts.

## Décision du joueur

1. Amorçage unique à la dague : **oui, jusqu'à 90 000 LP** (joueur, 27/12, rapporté par la chef).
2. Forcer les chunks x8176-8191 z8064-8079 et x8160-8175 z7984-7999 (sinon les usines n'avancent que joueur à côté).

## Lignes à ajouter à `recherches.md`

```
## Black iron (lu le 27/12 ; `plans/black-iron.md`)
- Retenu : table 3×3, 4 compressed_slate + 4 HDPE + 1 wyvern_core → 48. Écarté : 2 recettes Ender Crafter (enderium, redstone renforcée, void renforcé). Besoin T7 : 169 (elite_crafter 17 compris).
- LP : Virtual Sacrificer (dague + 2 ardoises imprégnées + 2 reagentbinding, palier 3), 1 mB = 1 LP, 250 ticks/op ; le pack redéfinit les valeurs (`add_blood.js`, les .json du mod sont vidés) : enderman Advanced 65 LP à 15 000 FE/t, dragon Self Aware 180 (retenu, joueur) à 75 000, wither Basic 100 à 1 500 000 ; end_prediction ×2,25 ; s'arrête seul si l'autel est plein. Autre : Fire Attuned, 6 terrasteel → 30 000 LP. Lu.
- Autel : le fluide par tuyau/seau n'entre qu'à 20 LP/s ; une orbe non liée posée dans l'autel garde la progression d'un craft sans rien prendre (lu, non testé).
- compressed_slate : 1 compressium:stone_1 à l'autel, 9 000 LP. Lu.
- HDPE : 2 bio fuel + 10 eau + 100 H2 → substrat + 100 éthène ; substrat + 50 éthène liquide + 10 O2 → granulé ; 3 → plaque. Lu.
- Draconium : poudre = tamis end stone broyée (10 %) → four. Lu.
```

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- **M4 NON COMMENCÉ (27/12)**, aucun coup de dague, rien posé. Sang sans perte = 68 000 LP pile (20 ardoises 20 000, table 1 000, clé 1 000, dague de sacrifice 3 000, orbe 25 000, 2 imprégnées 16 000, réseau 2 000). Mais la cuve sans rune de capacité tient ~10 000 et l'orbe en boit 400 LP/s (dague ≈ 58) ; cuve vide, la progression recule de 400 LP/s (lu dans le code de `BloodAltar`, pas testé). (La voie « retirer à cuve vide » ne marche pas : voir la méthode A du morceau 4.) Rune de capacité = 1 ardoise imprégnée chacune, 8 nécessaires : pire. Attend la décision du joueur.
- M1 fait et vérifié (27/12) : 4 hdpe_sheet commandées deux fois, ~86 s chacune, sans geste ; requester 256 lots de 16 ; 282 plaques/h avec cartes (58 → 82 en 5 min ; 105/h sans).
- Écarts : tube O2 par l'ouest puis y71 (évite le réservoir) ; tuyau d'eau par 8179,70 (sinon eau dans le fournisseur A) ; 16+16 cartes dans les PRC ; points de flux à 100 000.
- Contrôle carte (agent `controleur`) : aucun écart. Cartes d'amélioration au ME : 21 vitesse, 4 énergie, sans patron.
- Non vérifié : marche joueur loin (chunk z8064-8079 non forcé) ; eau passée au ME par la 1re pose (cellule fluide 1k non relue).
