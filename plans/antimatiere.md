# Lot : antimatière (SPS) pour le mineur T7

Écrit par la session d'étude le 27/12/2026 (lu : KubeJS, jars, configs, `pi_recipes` ; **rien testé en jeu**). Quartiers : Arrivée, Chimie, Crusher et tamis, Nucléaire, mining dimension. Fiches à lire : M1 `zones/arrivee.md`, `zones/fonte.md`, `zones/chimie.md`, `zones/dimensions.md` ; M3 `zones/gravier.md` ; M4 à M7 `zones/nucleaire.md`.

**À savoir avant tout**
- Les coques du SPS se font avec du polonium et du plutonium : il faut brûler ~10 M mB **avant** d'avoir le SPS.
- **Une turbine pleine d'énergie ne condense plus** : l'eau quitte le réacteur et ne revient pas. L'ordinateur règle donc le burn sur l'énergie de la turbine.
- Le petit réacteur garde sa règle « à la main ». Le grand est alimenté par le ME, seulement avec la sécurité testée.

## Ordre des morceaux

| # | Morceau | Brûle ? | Attend | Contrôle |
|---|---|---|---|---|
| 1 | Uranium (Void Miner T6 en Overworld), yellow cake, chaîne combustible | non | rien ; **le lancer tôt, il fait le stock** | voir « Usine » |
| 2 | HDPE automatique (~800 plaques), commun avec `plans/black-iron.md` | non | rien (déjà en tête dans `ETAT.md`) | 64 `mekanism:hdpe_sheet` |
| 3 | Water Condenser T1, puis T2 | non | rien ; T2 : essences | eau qui monte au ME |
| 4 | SNA, 4 entangloporteurs, chambre de réaction, centrifugeuse isotopique | non | vérifier la radiation du serveur | montés à vide |
| 5 | Réacteur, turbine, ordinateur, **à sec** | non | 3 | tous les essais de coupure passent |
| 6 | Combustion par paliers, pastilles Po et Pu, coques | **oui** | 1, 2, 4, 5 | 198 `mekanism:sps_casing` |
| 7 | SPS, 52 mB/t, antimatière, nucléosynthétiseur | oui | 6 | 6 `kubejs:shining_alloy_block` |

## Besoin (calculé, recettes et config lues)

Minerai → enrichissement (×2) → lingot → 2 yellow cake → 500 mB de combustible chacun (mesuré) → 1 mB brûlé = 1 mB de déchets → 10 déchets = 1 Po (SNA) ou 1 Pu (centrifugeuse) → SPS : 1 000 Po = 1 mB d'antimatière.

| Poste | Antimatière ou gaz | Déchets |
|---|---|---|
| Nucléosynthétiseur (2 pastilles) | 2 000 mB | 20 M mB |
| 6 blocs shining (216 enrichis) | 216 mB | 2,16 M mB |
| Coques du SPS : 182 + 16 (4 ports) = 198, à 4 pastilles Po + 1 Pu + 4 HDPE ; bobine : 3 Po | 795 000 Po + 198 000 Pu | ~9,9 M mB |
| **Total** | **2 216 mB** | **~32 M mB** |

~16 000 minerais, ~64 000 yellow cake, ~16 000 fluorites, au plus autant de poudre de soufre (supposé). Première pastille d'antimatière après 20 M mB ; rien d'utilisable avant le nucléosynthétiseur.

## Débit retenu : 52 mB/t (demande du joueur), chiffres vérifiés dans le jar

| Maillon | Chiffre | Verdict sur le calcul de la chef |
|---|---|---|
| Réacteur 7×7×7 | 13 colonnes en damier × 4 assemblages = 52 mB/t, refroidissement 100 % ; cuve à eau 34,3 M mB | confirmé |
| Température normale | 373 + burn × 1 000 000 / 109 000 : **~850 K à 52**, 593 à 24, 446 à 8 | nouveau : un seuil à 600 K couperait en marche normale |
| Uranium, T6 en Overworld | poids 10 sur 303, 512 objets par 500 ticks : **~40 minerais/min** à la config (57 avec les ~1 720/min notés dans `ETAT.md`) ; besoin 31 | assez dans les deux cas ; à mesurer |
| Turbine 7×7 | hauteur du disperseur limitée à 11 : **18 pales au plus, pas 22 ni 28** ; 5 bobines | **corrigé** : 51 400 FE/t par mB/t, soit **2,67 M FE/t** à 52 (pas 3,27 M) |
| Évents | débit = min(vapeur, évents × 32 000) **× remplissage de la cuve**. À 33 évents la cuve serait pleine à 98 % | **corrigé : 85 évents** (cuve à ~38 %) |
| Condenseurs | 64 000 mB/t pièce ; 17 = 1,088 M pour 1,04 M, trop juste (le surplus est perdu) | **20** |
| Vapeur, réacteur → turbine | ports collés aux valves, aucun tuyau | débit sans limite lue |
| Eau, turbine → réacteur | tuyaux mécaniques ultimes : 128 000 mB de capacité par bloc, les évents y poussent | **20 tuyaux au moins** d'un seul tenant (≥ 2,5 M). Calculé, à surveiller au palier 52 |
| Turbine pleine d'énergie | mode « Idle » : la vapeur reste, la cuve du réacteur se vide. « Dumping » : la vapeur est détruite, **l'eau est perdue** | dans les deux cas, coupure sur l'eau en ~1 à 2 s |
| SPS | 40 000 FE/t par mB/t = 2,08 M à 52 | confirmé |

**Temps** : avant le SPS, le burn est limité par la demande électrique, ~32 à 36 mB/t (10 M mB en ~4,3 h) ; ensuite 52 (22 M mB en ~5,9 h). **~10 h** de serveur, chunks chargés.
**Énergie** : demande avec SPS ~3,95 M FE/t (base 1,04 avec le T6 Nether, T6 Overworld 0,63, SPS 2,08, ~0,2 supposé) ; panneaux 2,41 + turbine 2,67 = **5,08 M**. Aucun panneau à ajouter ; la marge (1,3×) est sous la règle « double » (question 2). Priorité du flux point de la turbine **au-dessus** des panneaux, sinon elle se remplit.

## Comparaison

| Voie | Débit | Coût et énergie | Déjà automatique ? | Sans geste ? | Source |
|---|---|---|---|---|---|
| **Uranium** A. **Void Miner T6 en Overworld** | ~40 minerais/min | 635 000 FE/t ; contrôleur et pièces refaisables d'une commande | oui | oui | `add_voidminers.js`, config, gabarit du jar |
| B. Void Miner T5 (pièces au ME) | 6 à 11 minerais/min | 158 000 à 349 000 | oui | oui | idem ; trop lent pour 52 |
| C. tamis et netherrack | 3,5 lingots/min pour 2 | 80 000 netherracks, **aucune source** | non | non | `zones/netherrack.md` |
| **Déchets → Po** A. **SNA en mining dimension** | ~600 mB de déchets/t par SNA | 0 FE ; QE | à monter | oui | calculé du jar |
| B. SNA à la base | moitié (nuit), 1 suffit encore | sans QE | — | oui | écartée : décision du joueur |
| C. Event Horizon | 4 000 Po → 5 mB | 2,14 G FE ; exige déjà le nucléosynthétiseur | non | — | recettes mm |
| **Refroidissement** A. **eau + turbine à condenseurs** | 1,04 M mB/t de vapeur | produit 2,67 M FE/t | un remplissage | oui | jar, config |
| B. sodium + chaudière + turbine | 520 000 mB/t | un multibloc de plus ; tour 0,9 mB/t | oui | oui | zones |
| C. eau neuve, vapeur jetée | 1,04 M mB/t | 17 Condensers T2 | — | oui | calculé |
| **Eau (remplissage, pertes)** A. **Water Condenser T1 puis T2** | 625 puis **62 500 mB/t** | autant de FE/t que de mB | à monter | oui | KubeJS |
| B. Water Condenser T3 / cellule d'eau infinie | 6,25 M / illimité | fin de partie, antimatière | non | oui | lu |
| C. pompes (Mekanism, IF, NuclearCraft) | non comparés en détail | eau dans le monde | — | — | écartés |

**Retenu** : A partout. Tamis gardés pour le thermonucléaire.

## Usine

| Étape | Machine et position | Entrée | Sortie | Arrêt au seuil |
|---|---|---|---|---|
| Uranium (M1) | Void Miner T6 x8240-8248 y67-73 z8147-8155 | flux point (Chunk Loading) | bus d'import → ME | `uranium_ore` < 8 192 |
| Lingots (M1) | chaîne de la fonte (8204,68,8045) | ME | en place | idem |
| Yellow cake (M1) | usine d'enrichissement *Ultimate* dédiée, près de la chaîne combustible | bus `ingot_uranium` | ME | yellow cake < 4 096 |
| Combustible (M1) | chaîne x8180-8182 complétée | ME | interface → ME | combustible < 2 M mB (~32 min à 52) |
| HDPE (M2) | chambres z8073 | ME | ME | < 256 |
| Eau (M3) | Water Condenser x8207-8209 y68-70 z8120-8122 | flux point | bus d'import de fluide → ME | eau < 100 M mB |
| Po (M4) | SNA en mining dimension | QE `dechets` | QE `po` | déchets pleins → arrêt réacteur |
| Pu, pastilles (M4) | centrifugeuse + chambre de réaction près du réacteur | Po, Pu, eau, poudre de fluorite | ME ; déchet usé → réservoir en mode vidange | émetteur pastilles |
| Réacteur (M5) | x8272-8278 y68-74 z7876-7882 | ME (bus de gaz et de fluide) | vapeur → turbine ; déchets → QE | ordinateur |
| Turbine (M5) | x8272-8278 y68-82 z7883-7889 | vapeur | eau → réacteur ; énergie → flux | ordinateur |
| SPS (M7) | x8264-8270 y68-74 z7906-7912 | QE `po`, flux point | antimatière → ME | émetteur antimatière |
| Nucléosynthétiseur (M7) | près de l'usine thermonucléaire (z8051) | ME | ME | à la commande |

- Commande de contrôle (M1) : **256 `mekanism:yellow_cake_uranium` puis 100 000 mB de combustible de plus au ME, en moins de 3 min, sans geste**. Lot entier : 6 `kubejs:shining_alloy_block`.
- Gestes manuels restants : pose des blocs ; bouton de réarmement (voulu) ; cristaux de conversion d'essence si le patron échoue (M3).

## Emplacement

- Case de la maquette : quartier `nucleaire`. **Réacteur : « Fission Mekanism » n° 2** (x8272-8278 z7876-7882). **Turbine : n° 4**, avancée d'un bloc pour toucher le réacteur (x8272-8278 z7883-7889 ; à reporter sur la maquette). **SPS** x8264-8270 z7906-7912 ; Event Horizon réservé x8272-8278 z7906-7912. **Water Condenser** : quartier Crusher et tamis, lot sud du module Gravier, x8207-8209 z8120-8122.
- Petit réacteur (x8266-8268 z7878-7880) : bloque l'emplacement n° 1 seulement ; ne pas le démonter.
- Mineur à uranium : hors maquette, à l'est du quartier Arrivée (x8216-8231 réservé aux batteries). Passerelle y67 x8216-8239 z8150-8152.
- SNA : mining dimension y256, ciel libre, à côté des panneaux sans en couvrir (x8196-8200 z8185, **à contrôler**).
- Agrandissement : 2e réacteur et turbine au module x+16 ; 2e SNA à côté ; 2e condenseur à l'offset z+8 du même lot.
- À démonter et nettoyer : rien.

## Pose

### M1 : uranium et combustible (rien ne brûle)

**Relu par la chef le 27/12** : dalle Arrivée x8200-8215 en place jusqu'à x8215 ; rien vu en x8216-8250 z8144-8156 y60-75, mais lu de loin, donc **à relire sur place**. Câble y66 z8146 x8200-8204 en place.
**Deux parties, contrôlées l'une après l'autre** : A. le mineur (points 1 à 5) ; B. la chaîne de combustible (point 6). S'arrêter proprement après A si le contexte devient lourd.
**Place au ME, avant d'allumer** : 8 000 minerais demandent ~480 cycles, donc ~245 000 autres objets de ~45 sortes (calculé). Lire types et octets libres ; s'il en manque, ajouter des cellules sans toucher aux 4 composants 64k réservés ni à l'ordre des cases (`zones/coeur-ae2.md`).
**Combustible** : aucun raccord vers le petit réacteur ; garder le câble 8180-8181,69,8078.
**Mesures sur 5 minutes** : objets par minute, et octets consommés. L'uranium tombe par paquets de 512, donc 5 minutes ne donnent pas son débit : le dire, ne pas l'extrapoler.

1. **Mineur, gabarit `caerium` du jar** (x = 8240 + colonne, z = 8147 + ligne ; F cadre, P vitre, M modificateur)
   - y67, plancher :
     ```
     z8147  "  FFFFF  "
     z8148  " FMMMMMF "
     z8149  "FPPPPPPPF"
     z8150  "FPPPPPPPF"
     z8151  "FPPPPPPPF"
     z8152  "FPPPPPPPF"
     z8153  "FPPPPPPPF"
     z8154  " FMMMMMF "
     z8155  "  FFFFF  "
     ```
     M : 9 `caerium_item_modifier`, 1 `caerium_energy_modifier` en 8244,67,8154.
   - y68 et y69 : 4 cadres en (8244,8147), (8244,8155), (8240,8151), (8248,8151).
   - y70 : (8244,8148), (8244,8154), (8241,8151), (8247,8151).
   - y71 : (8244,8149), (8244,8153), (8242,8151), (8246,8151).
   - y72 : (8244,8150), (8244,8152), (8243,8151), (8245,8151).
   - y73 : contrôleur **8244,73,8151**. Flux point 8244,73,8150 (Bypass Limit, Chunk Loading). Bus d'import (4 vitesse, carte redstone) sur un câble en 8245,73,8151, face ouest.
   - Câble ME : y66 de x8204 z8146 à x8249, puis sud jusqu'à z8151, montée x8249 y67-73, ouest y73. Arrêt : même montage que les émetteurs du module Gravier.
2. **Pièces** (44 `caerium_frame`, 35 `glass_panel`, 10 modificateurs, 1 `caerium_miner`) : commandées au ME ; garder le contrôleur en réserve, en commander un neuf. Plus flux point, ~30 câbles, pierre lisse, bus, 2 émetteurs.
3. **Ordre** : contrôler que x8240-8249 z8147-8155 est vide de y73 jusqu'au fond ; passerelle ; plancher depuis le bord (aimant allumé) ; cadres étage par étage ; contrôleur en dernier. Retour : contrôleur d'abord. Vérifier « formé », ~635 000 FE/t, 512 objets par cycle. `mekanism:uranium_ore` doit être dans les filtres 8204,68,8046, sa poudre sur 8205,69,8045.
4. **Types au ME** : ~45 sortes, ~1 200 à 1 700 objets/min. Regarder types et octets libres avant ; ajouter des cellules.
5. **Stock avant allumage : 8 000 minerais** (le tirage sort de l'uranium 1 cycle sur 30, par 512 ; 40 min sans rien restent possibles).
6. **Chaîne pour 52 mB/t** (par minute : 62 lingots, 125 yellow cake, 31 fluorites, ~31 soufres). Machines, à comparer avec celles posées :

   | Machine | Nombre | Améliorations vitesse |
   |---|---|---|
   | Enrichissement *Ultimate* (yellow cake) | 1 | selon usine |
   | Oxydeur à yellow cake | **2** (un seul fait 120/min) | 8 |
   | Chambre de dissolution (HF) | 1 | 4 au moins |
   | Infuseur UF6, centrifugeuse | 1 + 1 | 6 au moins (64 mB/t) |
   | Oxydeur à soufre, infuseurs SO3 et H2SO4, condensateur rotatif, séparateur | 1 chacun | 4 au moins |

   Calculé sur les durées de base de Mekanism ; `mekanismupgradesreborn` peut changer l'effet des améliorations : mesurer. Lire fluorite et soufre : sous 16 000, ajouter le sable à un tamis T3 (45 % de fluorite) et le soufre du tamis.
7. **Fini quand** : la commande de contrôle passe. Combustible **stocké, relié à aucun réacteur**.

### M2 : HDPE

Chaîne des chambres à pression sans passage à la main (commune avec `plans/black-iron.md`).

### M3 : Water Condenser

1. **Arbre des pièces**

   | Pièce | Recette | Source |
   |---|---|---|
   | 20 `factory_blue_framed_circuit` | plaque `factory_dotted_rusty_plate` au four ou à la découpeuse ; 24 plaques = 4 pierres (basalte, pierre dure…) + 4 fer | matrice + four |
   | 4 `mob_grinding_utils:tank` | 4 fer + 5 verres | matrice |
   | T1 : `empowered_diamatine_crystal_block` | empowerer (ligne en service, `recherches.md`) | `zones/chimie.md` |
   | Sortie `normal_fluid_port_output` | small (4 cobalt, 2 redstones, diamant, hopper, seau) puis 4 cobalt, 2 redstones, hopper, seau | matrice |
   | Entrée `normal_energy_port_input` | tiny → small (`conductive_conduit`) → normal (`enderium_conduit`), 4 cobalt et 2 redstones à chaque étage | **conduits : source à vérifier** |
   | `water_condenser_controller` | 2 `redstone_servo`, 2 `rf_coil`, 2 blocs de cobalt, 1 manasteel, `elite_fluid_tank`, `simple_black_hole_tank` (plastique, perle, yeux, 2 `pity_black_hole_tank`, `machine_frame_simple`) | recettes lues ; patrons à encoder |
   | T2 : `supremium_gemstone_block` | 9 × (`prosperity_gemstone` [4 éclats + 1 diamant] + 2 essences de supremium) | 36 éclats, 9 diamants, 18 supremium |

   Le port de sortie doit être **normal** (2,56 M) : un cycle du T2 sort 1 000 000 mB, le petit (640 000) bloquerait.
2. **Conversion d'essence (vérifiée)** : 4 → 1 à chaque rang, soit **4 608 inferium** pour 18 supremium (20 936 au ME selon la chef). Seule voie accessible : les cristaux `matc` (le Multi Compressor exige le Master Infusion Crystal, fin de partie). Usures par défaut : inferium 256, prudentium 512, tertium 1 024, imperium 2 048 ; il faut 1 152 conversions inferium, donc **~6 cristaux inferium**, 2 prudentium, 2 tertium, 1 imperium, 1 à chaque fois consommé par le rang suivant. Le patron AE2 avec un outil qui s'use est **à tester** ; repli : conversions à la grille une fois, à signaler au joueur.
3. **Pose** (x8207-8209, z8120-8122, contrôle : cases libres ; le plancher est à y67)

   | Couche | z8120 | z8121 | z8122 |
   |---|---|---|---|
   | y68 | C C C | C **E** C | C C C |
   | y69 | **F** T P3 | T **X** T | P3 **K** P3 |
   | y70 | C C C | C C C | C C C |

   (de gauche à droite x8207, 8208, 8209 ; C circuit, E port d'énergie, F port de fluide, T réservoir, X bloc central, K contrôleur face sud, P3 et le centre de y70 : circuit). Si la structure ne se forme pas, mettre aussi des ports de fluide en P3 et un port d'énergie au centre de y70 (**non lu** : si tous les emplacements de port sont obligatoires).
4. Bus d'import de fluide sur F → câble ME ; flux point sur E. **T1** d'abord (625 mB/t : 40 M mB en ~53 min, suffisant pour commencer). **T2** : casser le bloc central, poser le supremium ; reposer le contrôleur s'il reste « Tier 1 ».
5. **Fini quand** : l'eau monte au ME sans geste et s'arrête à l'émetteur.

### M4 : polonium et pastilles

1. **Tenue complète portée, vérifiée avec `pi_inventory`** (sinon ne pas commencer).
2. **Radiation du serveur** : la config locale a `radiationEnabled = false`, donc déchets, Po et Pu sont des gaz ordinaires, QE compris. Vérifier en jeu (infobulle des déchets : mention de radioactivité = activée). Activée : le QE les refuse, **s'arrêter**.
3. SNA au soleil ; deux fréquences privées (`dechets` base → mining, `po` retour) : un entangloporteur n'a qu'un tampon de gaz. Faces : entrée d'un côté, sortie + éjection de l'autre, le reste sur « rien » (un QE neuf a des faces actives). Les deux chunks doivent être chargés.

### M5 : réacteur et turbine, à sec

1. **Tenue complète portée, vérifiée avec `pi_inventory`**. Aucun combustible dans la construction, aucun bus de combustible posé. Vérifier que CC:Tweaked a ses recettes (« feu vert »).
2. **Réacteur 7×7×7**, coque x8272-8278 y68-74 z7876-7882 (~218 blocs).
   - Intérieur x8273-8277 z7877-7881 : 13 colonnes là où (x − 8273) + (z − 7877) est pair : assemblages y69-72, barre de contrôle y73.
   - Face sud (z7882) : **3 ports de vapeur** 8274, 8275, 8276 à y70, mode sortie de réfrigérant.
   - Toit (y74) : 2 ports d'entrée d'eau (8274 et 8276, z7878). Face nord : entrée combustible 8275,70,7876, sortie déchets 8273,70,7876.
   - Face est (x8278) : 3 adaptateurs logiques (activation, température, lecture). **L'ordinateur et ses fils restent en x8279-8280, même chunk** (jamais côté ouest).
3. **Turbine 7×7×15**, coque x8272-8278 y68-82 z7883-7889.
   - y69-77 : 9 rotors au centre (8275,z7886), 18 pales. y78 : complexe rotatif au centre + 24 disperseurs.
   - y79 : 5 bobines (au-dessus du complexe et ses 4 voisins) + 20 condenseurs saturants. y80-81 : vide.
   - **85 évents** : tout le toit y82 (25) et les murs y79-81 (60). Arêtes en coque partout.
   - **3 valves** face nord (z7883) en 8274-8276,y70, **collées aux ports de vapeur** ; 1 valve d'énergie face est avec son flux point (priorité haute, Bypass Limit, Chunk Loading).
   - Compte approximatif : ~320 coques, 85 évents, 4 valves. Le reste des murs bas peut être en verre structurel.
4. **Retour d'eau** : ≥ 20 tuyaux mécaniques ultimes d'un seul réseau, des évents (face nord et toit) aux 2 ports du toit du réacteur, rien d'autre branché dessus.
5. **Remplissage** : export de fluide du ME vers un port d'eau (ME alimenté par le condenseur). 34,3 M mB pour le réacteur, plus ~5,5 M qui resteront en vapeur.
6. **Sécurité** : monter, programmer, faire tous les essais ci-dessous.

### M6 et M7 : allumage, puis SPS

1. **Tenue complète portée, vérifiée avec `pi_inventory`** à chaque session.
2. Poser le bus d'export de combustible (Applied Mekanistics, commandé par la même ligne redstone). Son débit doit dépasser 1 040 mB/s : à mesurer.
3. Paliers 0,1 / 1 / 4 / 8 / 24 mB/t, chacun stable 10 minutes (température attendue : voir tableau ; eau > 90 % une fois stabilisée). Puis montée vers ~32 (limite électrique avant le SPS) : pastilles, coques.
4. SPS monté (M7) : palier 52, stable 10 minutes. Un arrêt déclenché ou un palier instable : rester coupé et le dire au joueur.

## Sécurité (exigence)

### Tenue
`hazmat_mask`, `hazmat_gown`, `hazmat_pants`, `hazmat_boots` Mekanism, M4 à M7. Radiations Mekanism : 25 + 40 + 20 + 15 = **100 %** (lu). Radiations NuclearCraft : système à part, désactivé en local ; la tenue y compte pour 15 niveaux, pourcentage non lu. Geiger et dosimètre facultatifs. La tenue ne protège pas d'une explosion ; noter l'armure retirée et la remettre.

### Est-ce sûr à 52 mB/t ?

**Contre la perte d'eau : oui, tant que l'ordinateur tourne.** La cuve se vide au pire de 3 % par tick ; avec une coupure à 70 % il reste 23 ticks, et le programme réagit en 2 à 3 ticks. Burn coupé, l'eau restante refroidit.
**Il n'y a pas de second filet indépendant à ce débit** : l'adaptateur « température » ne coupe qu'à 1 200 K, et sans eau le réacteur refroidit trop lentement. Calculé : ~40 % de dégâts à 8 mB/t, fonte possible dès ~18. Si le joueur veut que le réacteur survive même à une panne de l'ordinateur en même temps que de l'eau : **s'arrêter à 8 mB/t** (question 1).

### Câblage
- L'adaptateur « activation » reçoit la sortie redstone de l'ordinateur **à travers un comparateur en soustraction** ; l'entrée latérale du comparateur vient de l'adaptateur « température ». Ordinateur éteint ou 1 200 K = ligne à 0.
- L'ordinateur lit le réacteur par un adaptateur voisin, la turbine par un modem filaire sur une valve. Bouton de réarmement et bouton d'arrêt d'urgence (coupe la ligne) sur la passerelle.

### Programme (`startup.lua`, non testé ; noms de périphériques et méthodes à vérifier avec `peripheral.getNames` / `getMethods`)

```lua
local RS, BOUTON = "left", "top"
local r = peripheral.find("fissionReactorLogicAdapter")
local t = peripheral.find("turbineValve")

local function coupe(cause)
  redstone.setOutput(RS, false)
  pcall(r.scram)          -- erreur normale si déjà arrêté
  print("ARRET : " .. cause)
end

local function lire()
  local v = {}
  parallel.waitForAll(
    function() v.eau = r.getCoolantFilledPercentage() end,
    function() v.temp = r.getTemperature() end,
    function() v.degats = r.getDamagePercent() end,
    function() v.dechets = r.getWasteFilledPercentage() end,
    function() v.vapR = r.getHeatedCoolantFilledPercentage() end,
    function() v.vapT = t.getSteamFilledPercentage() end,
    function() v.elec = t.getEnergyFilledPercentage() end)
  return v
end

local function faute(v)
  if v.eau < 0.70 then return "eau" end
  if v.temp > 1000 then return "temperature" end
  if v.degats > 0 then return "degats" end
  if v.dechets > 0.80 then return "dechets" end
  if v.vapR > 0.50 then return "vapeur reacteur" end
  if v.vapT > 0.70 then return "vapeur turbine" end
  if v.elec > 0.90 then return "turbine pleine" end
end

local function marche(palier)
  local burn = 0.1
  r.setBurnRate(burn)
  redstone.setOutput(RS, true)
  while true do
    local v = lire()
    local f = faute(v)
    if f then return coupe(f) end
    if v.elec > 0.60 then burn = math.max(0.1, burn - 0.1)
    elseif v.elec < 0.40 and v.eau > 0.90 then burn = math.min(palier, burn + 0.05) end
    r.setBurnRate(burn)
    sleep(0)
  end
end

local ok, err = pcall(function()
  coupe("demarrage")       -- après redémarrage ou rechargement : toujours coupé
  while true do
    repeat os.pullEvent("redstone") until redstone.getInput(BOUTON)
    local v = lire()
    local f = faute(v)
    if f then print("refus : " .. f) else marche(settings.get("palier", 0.1)) end
  end
end)
coupe(tostring(err))
os.shutdown()              -- efface les sorties redstone
```

Palier : `set palier 8` dans le terminal. Montée de 0,05 mB/t par tour : 52 en ~1 à 3 min.

### Essais à sec (tous obligatoires avant le premier combustible)

| Essai | Attendu |
|---|---|
| Armer avec réacteur et turbine pleins d'eau | ligne à 1, réacteur « actif », rien ne brûle |
| Cuve remplie à moins de 70 % puis armer | refus « eau » |
| Retirer l'eau en marche (bus coupé, port de vidange) | coupure avant 70 % |
| Chaque autre seuil, abaissé sous la valeur lue dans le programme | coupure, puis remettre le seuil |
| Casser le modem de la turbine ; casser l'ordinateur | coupure (ligne à 0) |
| Ctrl+T ; redémarrage de l'ordinateur ; partir puis revenir (chunk) ; reconnexion au serveur | toujours coupé, attend le bouton |
| Bouton d'urgence ; signal de l'adaptateur température (simulé par une torche sur l'entrée latérale) | ligne à 0 |

**Fonte** : rayon 8 ; base à plus de 60 blocs, turbine et petit réacteur détruits. **Fuite** : radiation désactivée (à vérifier) = aucune contamination.

## Questions pour le joueur

1. **Accordé** : 52 mB/t par paliers, le joueur savait que tout repose sur l'arrêt automatique. Un seul essai à sec raté : ne pas allumer et le dire.
2. **Accordé** (« scale tout si nécessaire ») : ajouter les panneaux caerium pour retrouver la marge double avant le palier 52.
3. Forcer les chunks (mineur, réacteur, turbine, SPS, SNA, chimie, condenseur) par les flux points ?

(Déjà décidé le 27/12 : alimentation par le ME « par paliers » pour le grand réacteur ; maximum demandé.)

## Lignes à ajouter à `recherches.md`

```
## Antimatière (lu/calculé 27/12 ; `plans/antimatiere.md`)
- Uranium : Void Miner Overworld T3+ sort `mekanism:uranium_ore` (poids 10) ; T6 ≈ 40 minerais/min, 635 000 FE/t. Calculé.
- 1 lingot d'uranium = 2 yellow cake = 1 000 mB de combustible.
- Turbine 7×7 : 18 pales au plus ; débit = évents × 32 000 × remplissage ; pleine d'énergie, elle ne condense plus.
- Réacteur 7×7×7 à l'eau : 373 K + burn × 9,2 K. SPS : coques en pastilles Po et Pu.
- Essences 4 → 1 par cristaux `matc` (usure 256 à 2 048). Water Condenser T2 : bloc central supremium, port de sortie normal.
```

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- Fait et vérifié :
- Commande de contrôle, durée mesurée :
- Écarts au plan :
- Non vérifié :
