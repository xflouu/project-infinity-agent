# Lot : pièces et contrôleur du mineur Void T6 (puis T7) par commande au ME

Écrit par la session d'étude le 26/12/2026. Quartier et lot de la maquette : Crafts géants, module 0, lot sud (« Tables et PackagedAuto »). Fiches à lire : `zones/coeur-ae2.md`, `zones/fonte.md`, `zones/dimensions.md`, `zones/chimie.md`.

## Ce qui peut être construit tout de suite

| Morceau | Contenu | Sans réponse du joueur ni autre lot ? | Objets requis (stock lu au ME le 26/12) | Commande de contrôle |
|---|---|---|---|---|
| 1. Pièces | patrons 3×3 dans la matrice : cadres, modificateurs, blocs de cristal, mineurs rubétine → azurine (T7 compris). Aucun bloc à poser | **Oui, tout de suite** | patrons vierges ~40 (8 au ME, faire d'abord le patron du patron vierge) ; matrice : 218 patrons sur 1 656 | **64 `voidminers:caerium_frame` + 35 `glass_panel` + 9 `caerium_item_modifier` + 1 `caerium_energy_modifier`** (64 et non 44 : dépasse les 48 cadres T5 en stock) |
| 2. Crafter avancé 5×5 | Advanced Package Crafter + AE All Pattern, à la place de la table avancée | Posable tout de suite, **mais non prouvable** avant 3 et le lot alliage ; chunk à forcer (question 1) | black iron 17 (41 au ME) ; composant avancé, catalyseur redstone : 0, à encoder ; table avancée : celle posée (réemployée) | partielle : le contrôleur T6 apparaît « craftable » et le plan à sec ne manque que `phantom_breaker` et blocs thermo. Finale : **1 `voidminers:caerium_miner`** |
| 3. Phantom Breaker | 2 par contrôleur T6 | **Non** : membranes de phantom et argile sans source automatique (questions 2, et 2 d'`ETAT.md`) | `phantom_breaker` 0 | 2 `actuallyadditions:phantom_breaker` (étude à part) |
| 4. T7 | Elite Package Crafter 7×7 + ingrédients T7 | **Non** (après 2, 3, alliage) | voir « Ce que le T7 ajoute » | 1 `voidminers:amethystine_miner` |

## Besoin (déplié, recettes lues en jeu par `pi_recipes` et dans le jar ; totaux calculés)

T6 complet : 44 `caerium_frame`, 35 `glass_panel`, 9 `caerium_item_modifier`, 1 `caerium_energy_modifier`, 1 `caerium_miner`.

- Cadre : chaque palier = cadre précédent + 4 cristaux + 4 obsidiennes ; rubétine part de `frame_base` (4 pépites d'or, 4 fer, 1 `structure_panel`). Paliers : rubétine, aurantium, citrinétine, verdium, azurine, caerium, (améthystine).
- Modificateur : précédent + 4 cristaux + 4 diamants (objets) ou 4 redstones (énergie) ; départ `null_modifier` (4 obsidiennes, 4 fer, 1 `structure_panel`). Paliers intermédiaires lus pour rubétine, verdium, caerium ; les autres supposés identiques.
- `structure_panel` : 4 fer, 4 pépites d'or, 1 redstone. `glass_panel` : `structure_panel` + 1 verre.
- Contrôleur (table 5×5) : 7 verres, 4 `azure_silver_ingot`, 2 `phantom_breaker`, 8 `caerium_block`, 2 `thermonuclear_alloy_block`, 1 `azurine_miner`, 1 obsidienne.
- Chaîne des mineurs (3×3) : 5 verres + mineur précédent + 2 blocs du palier + 1 obsidienne (rubétine : 1 diamant à la place du mineur ; verdium : 1 `alloy_atomic` ; azurine : 1 `block_alloy_atomic`).

| Matière pour un T6 | Besoin | Stock | Source continue ? |
|---|---|---|---|
| Cristaux caerium / azurine / verdium / citrinétine / aurantium / rubétine | 288 / 234 ×5 | 21 438 / 18 999 / 19 639 / 22 738 / 13 728 / 13 013 | oui, mineur T6 (les 6 sont dans le filtre B du trop-plein) |
| Obsidienne | ~1 100 | 5 001 | oui, Blast Chiller avec seuil |
| Diamant / redstone / fer | 217 / ~115 / ~580 | 50 258 / 10 102 / 458 959 | oui (tamis) |
| Pépites d'or | ~530 | 1 925 | or 150 749 ; patron lingot → 9 pépites à vérifier |
| Verre | ~70 | **34** | four + ligne « verre » du requester 1, sable au crusher T2 (`sand_recipe2`, lu) ; à vérifier en jeu |
| `alloy_atomic` | 10 | 17 | patron du bloc lu au ME ; **patron d'infusion atomique non confirmé** |
| `azure_silver_ingot` | 4 | 74 | oui (tamis end stone, patrons four) |
| `thermonuclear_alloy_block` | 2 | 0 | **lot alliage** (`plans/alliage.md`), entrée fournie |
| `phantom_breaker` | 2 | 0 | **rien d'automatique** (ci-dessous) |

### Patrons et usines : état

- **Lu au ME « craftable »** : `structure_panel`, `frame_base`, `glass_panel`, `null_modifier`, `caerium_block`, `block_alloy_atomic`, `wyvern_core`, `draconium_core`, `advanced_table`, composants basic et advanced.
- **Non lu** (lecture ME impossible, joueur aux commandes) : cadres, modificateurs, mineurs, blocs rubétine à azurine et améthystine. La session du morceau 1 les passe à sec avant d'encoder. Au moins le contrôleur T6 a été fait à la main.
- **Rien** : `phantom_breaker`, `elite_component`, `compressed_slate`, HDPE (chambre à la main), white diamond, ingots d'élément, eclipse, shining.

### Pièces rares

- **Azurine, verdium, caerium** : mineur T6, automatique (stocks lus).
- **`block_alloy_atomic`** : 9 `alloy_atomic` ; vérifier le patron d'infusion.
- **`wyvern_core`** : patron présent ; `draconium_ingot` 20 au ME (poudre du tamis end stone au four, patron non vérifié). Nether stars 256 (réserve de 6 intacte).
- **Black iron** : 48 par craft = 4 `compressed_slate` (36 ardoises vierges à l'autel, à la main) + 4 HDPE (à la main) + 1 `wyvern_core`. L'autre recette (Ender Crafter) n'a pas de machine. **Pas automatique** : le stock de 41 suffit au morceau 2 ; le T7 en demande ~170 (calculé).
- **Catalyseurs** : table 3×3, seuls le black iron et les composants comptent. `redstone_ingot` = fer + redstone (recette du pack).
- **`phantom_breaker`** = `breaker` (7 cobblestones, `basic_coil` = 4 cristaux de restonia + quartz noir, `void_crystal`) + `phantom_itemface` (coffre, **2 membranes**, `advanced_coil`, `ender_casing` = 4 perles + **4 diamatines renforcées** + bloc de quartz noir). Quartz noir : `quartz_dark` au four (automatisable). Restonia, void, diamatine : reconstructeur (automatisable, non testé). Diamatine renforcée : empowerer avec **argile** (bloquée, pas d'eau au ME) et teinture. Membranes : modèle HNN `phantom` (il faut tuer des phantoms) puis Loot Fabrication (8 par prédiction, multibloc non monté). Seule autre recette : nucléosynthèse (antimatière). Lu.

## Comparaison : crafter les tables (chercheur : jars, KubeJS, configs ; rien testé)

| Voie | Débit par machine | Coût et énergie | Entrées, déjà automatiques ? | Tourne sans geste ? | Source |
|---|---|---|---|---|---|
| A. PackagedExCrafting + `packaging_provider` + encodeur | 1 craft par envoi ; 2 500 FE (avancé 1 000) | crafter + provider, encodeur, 2 porte-recettes | ME | oui, le crafter renvoie au ME | lu jar |
| B. Même crafter + **AE All Pattern** (`pattern_linker` + `pattern_binder`), mod installé en bêta 0.2.8 | idem ; linker 2 AE/t, 1 canal | linker (4 fluix, 1 processeur d'ingénierie, 3 fer, 1 pattern provider), binder : rien à encoder | ME | oui sur le papier (retour auto) | lu jar + config |
| C. Tables automatiques Extended Crafting | — | — | — | non : `autoTablesEnabled = false` | lu config |
| D. Crafting Core + socles | — | — | — | non : recettes « combination » seulement | lu |
| E. Integrated Crafting / assembleurs ExtendedAE, advanced_ae, mae2, neoecoae… | — | — | — | aucun ne lit ces recettes (E supposé, les autres scan des jars) | lu |

**Retenue : B**, repli sur **A** avec le même crafter si B échoue. **Avancé 5×5 d'abord** (et non Elite) : il consomme 1 table avancée, celle déjà posée, donc aucune pression à la main ni black iron à produire. **Plus tard** : Elite 7×7 pour le T7, dont la `elite_table` (5×5) sera craftée par le crafter avancé. Aucun tutoriel 1.20 trouvé sur internet ; branchements lus dans le guide des jars.

## Usine

| Étape | Machine et position | Entrée amenée par | Sortie rangée par | Arrêt au seuil |
|---|---|---|---|---|
| Panneaux, cadres, modificateurs, blocs, mineurs ≤ azurine | Assembler Matrix 8184-8189,68-73,8108-8113 | ME | matrice | à la commande |
| Lingots, verre, alliage | fonte et chimie en place | ME | en place | requesters |
| Contrôleur T6 (5×5) | Advanced Package Crafter 8187,68,7951 | linker 8185,68,7951 | le crafter, au ME | à la commande |
| T7 (7×7), plus tard | Elite Package Crafter 8183,68,7951 | le même linker | idem | à la commande |

- Commande de contrôle (lot entier) : **1 `voidminers:caerium_miner`** puis les 89 autres pièces du morceau 1.
- Gestes manuels restants : pose des blocs (morceau 2) ; **tant que 3 n'est pas fait : les Phantom Breakers** ; black iron (HDPE, autel) et pression de la chambre pour construire le T7 — chantiers, pas pour refaire un T6.
- Pas de ligne au requester pour les pièces (à la demande).

## Emplacement

- Case de la maquette : Crafts géants, module 0, lot sud, « Tables et PackagedAuto » : **x8176-8189 z7949-7954**, sol y67. La table avancée en 8189,68,7950 est déjà dedans. Carte non chargée pendant l'étude : **sol, place libre, câble ME et chunk à lire sur place** (le câble principal x8194 n'est pas vérifié au nord de z7978).
- Agrandissement : crafters tous les 2 blocs vers l'ouest sur z7951 (8183, 8181, 8179, 8177), même câble, même linker ; 2e rangée z7953. Rien à démonter.
- À démonter et nettoyer : table avancée 8189,68,7950 (vide), qui devient l'ingrédient du crafter ; reboucher le sol s'il y a un trou ; mettre à jour `zones/dimensions.md` et créer `zones/crafts.md`.

## Pose

### Morceau 1 (aucun bloc)

1. À sec (`pi_ae_craft` dry) : 64 cadres, 9 + 1 modificateurs, 35 vitres, `azurine_miner` ×2. Noter les patrons présents.
2. Encoder les manquants (craft, sortie réelle), les shift-cliquer dans la matrice : 7 cadres, 7 + 7 modificateurs (objets, énergie), 5 mineurs, blocs de cristal, pépites d'or, patron vierge. Verre : encoder avec `minecraft:glass` (les mineurs demandent un « verre » au choix).
3. Vérifier que `alloy_atomic`, le verre et le sable remontent seuls ; sinon le noter comme chantier.
4. **Fini quand** : la commande du tableau aboutit sans geste.

### Morceau 2

**Mise à jour de la chef, 26/12 au soir** : morceau 1 fini (cadres, vitres, modificateurs et mineurs jusqu'à l'azurine sortent du ME). L'avenue fait maintenant 9 de large jusqu'à z7893 (briques de pierre, lampes en x8195) : le câble principal passe **dessous**, y66, sans changer le sol. Dernier câble lu par la chef : 8194,66,7978 ; de là à z7952, ~26 câbles, puis ~9 vers l'ouest. Alliage thermonucléaire : 7 blocs au ME. Chunk non forcé (décision 1 du joueur) : ne pas l'attendre, noter la limite.
**Avant de dépenser** : `pi_ae_craft` avec `dry` sur chaque pièce. Black iron : 17 au plus sur 41, aucune nether star.

1. **Disposition** : câble ME y66 z7952 depuis x8194 (prolonger le câble principal sous l'avenue depuis son dernier bloc, longueur à lire) jusqu'à x8185 ; montées y67 sous 8185 et 8187,68,7952, puis le crafter et le linker en z7951 contre elles. Aucun câble d'énergie (le ME alimente, 2 500 FE par craft au plus).
2. **Objets** : 1 `advanced_crafter` = 4 black iron, 1 `me_package_component` (4 fer, 2 verres de quartz, noyaux d'annihilation et de formation, 1 `package_component` = 4 or, 4 planches, 1 œil d'ender), 2 `advanced_component` (ardoise de black iron + luminessence + 2 or), 1 table avancée, 1 `redstone_catalyst` (4 composants redstone + 1 black iron). Black iron total 17 (calculé ; 41 au ME), luminessence 6 (24 notées). 1 `pattern_linker`, 1 `pattern_binder`, ~20 câbles verre fluix (93).
3. **Ordre et retour arrière** : encoder et fabriquer linker, binder, composants → lire la case (aimant allumé, vide dessous supposé) → sol et câble → casser la table (dans l'inventaire) → commander le crafter → poser crafter et linker → binder : accroupi + clic sur le linker puis sur le crafter → contrôle partiel. Retour : reposer une table avancée (patron). Si les patrons de B n'apparaissent pas, ou réclament `botania:bifrost_perm` au lieu de n'importe quel verre : voie A (provider en mode « Direct » collé au crafter, patron de type Advanced).
4. **Fini quand** : contrôle partiel du tableau vu à l'écran, case relue ; le rapport dit « pas fini » jusqu'à la commande du contrôleur.

## Ce que le T7 ajoute (lu)

- Structure : 44 `amethystine_frame`, 25 `glass_panel`, 12 modificateurs (contre 35 et 10) : mêmes patrons qu'au morceau 1.
- Contrôleur 7×7 : 13 verres, **2 `caerium_miner`**, 11 `amethystine_block`, 9 `element_ingot`, 4 `eclipsealloy_ingot`, 2 `blockbreakert2`, 6 `shining_alloy_block`, 2 `white_diamond`.

| Ingrédient T7 | Voie lue | Automatique aujourd'hui |
|---|---|---|
| Améthystine | mineur T6 (16 366 au ME) | oui |
| `shining_alloy_block` ×6 | bloc thermo + 1 440 de gaz shining à l'usine d'infusion (10 blocs thermo en tout avec les contrôleurs) | non (lot alliage ; source du gaz à étudier) |
| `element_ingot` ×9 | 4 lingots d'élément = 40 essences + fer au Mechanical Empowerer (multibloc) | non |
| Eclipse ×4 | crusher T2 : 64 blocs de netherite + 8 `time_crystal` + goo T4 → 256 bruts | non |
| `blockbreakert2` ×2 | 4 celestigem (goo, à la main), 3 yeux, `blockbreakert1` | non |
| `white_diamond` ×2 | Void Miner en Overworld (minerai) | non (stock non lu) |
| Elite crafter | `elite_table` (12 composants elite, 2 catalyseurs, 4 netherite, 4 `infused_diamond`, 2 tables avancées, 1 bloc de dragonstone) + 4 black iron, 2 composants elite, 1 catalyseur redstone | non (black iron, pression) |

## Annexe : netherrack pour l'uranium (`plans/alliage.md`, morceau 4)

Besoin faible (calculé, tamis T3 : 16 broyées → 6,4 morceaux en moyenne) : **~190 netherrack pour 6 blocs thermo**. Le stock noté (1 488) couvre ~45 blocs : **pas de source à monter maintenant**, seulement le patron netherrack → broyée (crusher T2, existe).

| Voie | Débit | Ce qu'il faut | Verdict |
|---|---|---|---|
| Extrudeur igné | — | aucune recette de netherrack (lu, jar) | impossible |
| Graines `nether` en Botany Pot, 8 essences → 24 | non mesuré | graines (agglomeratio : netherrack, sable des âmes, briques et verrue du Nether ; graine palier 2), patron en matrice | **retenue plus tard** |
| Mechanical Drying Basin (ID) : lave → magma → netherrack | ~10/min calculé | 2 machines, batterie en cristaux de menril (source non trouvée) | écartée |
| Bassin de mana : 1 → 2 (200 mana) | rapide | catalyseur d'invocation (élémentium, pixie dust), mana | écartée |
| Tonneau : eau de sorcière + lave → 1 | lent | eau, absente du ME | écartée |

## Questions pour le joueur

1. Forcer le chunk x8176-8191 z7936-7967 (quartier Crafts) ? Sinon les crafts de table n'avancent que si le chunk est chargé.
2. Phantom Breaker : tuer des phantoms pour le modèle HNN puis monter la Loot Fabrication (et régler l'eau, décision 2), ou admettre de fournir à la main les 4 membranes et les diamatines renforcées par contrôleur ? Sans l'un des deux, le contrôleur n'est pas automatique.

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- Fait et vérifié (morceau 2, 26/12) : crafter avancé 8187 + linker 8185 (z7951) liés, case et câble posés ; `caerium_miner` « craftable », à sec il ne manque que 2 `phantom_breaker`. **Lot pas fini.**
- Commande de contrôle : non passée (breakers absents). Patrons en matrice pour crafter, linker, binder et leurs composants (sauf `advanced_table`).
- Écarts au plan : câble y66 sur z7951 (montées sous les machines) au lieu de z7952. Black iron consommé 17 ; 6 ardoises en trop au ME.
- Non vérifié : aucun craft réel (pas de recette 5×5 bon marché) ; renvoi au ME ; marche de loin.
- **Essai final réussi (27/12)** : 1 `caerium_miner` commandé au ME, reçu en ≤ 13 s sans geste, gardé au ME.
