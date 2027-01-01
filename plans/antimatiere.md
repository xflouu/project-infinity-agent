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
| 2 | HDPE automatique (~800 plaques), **fait** (`zones/chimie.md`) | non | rien | 64 `mekanism:hdpe_sheet` |
| 3 | Water Condenser T1, puis T2 | non | rien ; T2 : essences | eau qui monte au ME |
| 4 | SNA, 4 entangloporteurs, 2 chambres de réaction, centrifugeuse isotopique | non | vérifier la radiation du serveur | montés à vide |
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
**Énergie** : demande avec SPS ~3,95 M FE/t (base 1,04 avec le T6 Nether, T6 Overworld 0,63, SPS 2,08, ~0,2 supposé) ; panneaux 2,41 + turbine 2,67 = **5,08 M**. Aucun panneau à ajouter ; la marge (1,3×) est sous la règle « double » (question 2). Priorité de la prise de flux de la turbine **au-dessus** des panneaux, sinon elle se remplit.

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
| Uranium (M1, **fait**) | Void Miner T6 x8240-8248, `zones/arrivee.md` | flux point | ME | lingots ≥ 16 000 |
| Lingots (M1) | chaîne de la fonte (8204,68,8045) | ME | en place | idem |
| Yellow cake (M1) | usine d'enrichissement 8184,68,8078 | bus `ingot_uranium` | interface → ME | yellow cake ≥ 4 096 |
| Combustible (M1) | chaîne x8176-8181 z8077-8079 (M1, B2) | ME | interface 8180,68,8076 | combustible ≥ 2 M mB (~32 min à 52) |
| HDPE (M2) | chambres z8073 | ME | ME | < 256 |
| Eau (M3) | Water Condenser x8207-8209 y68-70 z8120-8122 | flux point | bus d'import de fluide → ME | eau < 100 M mB |
| Po (M4) | SNA 8197,256,8185 (mining dimension) | QE `dechets` | QE `po` | déchets pleins → arrêt réacteur |
| Pu, pastilles (M4) | centrifugeuse + 2 chambres de réaction au nord du réacteur | Po, Pu, eau, poudre de fluorite | ME ; déchet usé → réservoir en mode vidange | émetteur pastilles |
| Réacteur (M5) | x8272-8278 y68-74 z7876-7882 | ME (bus de gaz et de fluide) | vapeur → turbine ; déchets → QE | ordinateur |
| Turbine (M5) | x8272-8278 y68-82 z7883-7889 | vapeur | eau → réacteur ; énergie → flux | ordinateur |
| SPS (M7) | x8264-8270 y68-74 z7906-7912 | QE `po`, flux point | antimatière → ME | émetteur antimatière |
| Nucléosynthétiseur (M7) | près de l'usine thermonucléaire (z8051) | ME | ME | à la commande |

- Commande de contrôle (M1) : **combustible au ME +100 000 mB en moins de 3 min, yellow cake refait, sans geste**. Lot entier : 6 `kubejs:shining_alloy_block`.
- Gestes manuels restants : pose des blocs ; inscription du programme dans l'ordinateur et essais (une fois) ; bouton de réarmement (voulu) ; cristaux de conversion d'essence si le patron échoue (M3).

## Emplacement

- Case de la maquette : quartier `nucleaire`. **Réacteur : « Fission Mekanism » n° 2** (x8272-8278 z7876-7882). **Turbine : n° 4**, avancée d'un bloc pour toucher le réacteur (x8272-8278 z7883-7889 ; à reporter sur la maquette). **SPS** x8264-8270 z7906-7912 ; Event Horizon réservé x8272-8278 z7906-7912. **Water Condenser** : quartier Crusher et tamis, lot sud du module Gravier, x8207-8209 z8120-8122.
- Petit réacteur (x8266-8268 z7878-7880) : bloque l'emplacement n° 1 seulement ; ne pas le démonter.
- Mineur à uranium : hors maquette, à l'est du quartier Arrivée (x8216-8231 réservé aux batteries). Passerelle y67 x8216-8239 z8150-8152.
- SNA : mining dimension y256, ciel libre, à côté des panneaux sans en couvrir (x8196-8198 z8185, **à contrôler**). Postes à pastilles : x8273-8280 z7873-7875, au nord du réacteur.
- Agrandissement : 2e réacteur et turbine au module x+16 ; 2e SNA à côté ; 2e condenseur à l'offset z+8 du même lot.
- À démonter et nettoyer : rien.

## Pose

### M1 : uranium et combustible (rien ne brûle)

**Partie A faite** (27/12) : mineur T6 en marche, fiche `zones/arrivee.md`. Reste la partie B. Aucun raccord vers un réacteur : le combustible va au ME.

#### B0. D'abord : le trop-plein du mineur Overworld

Le mineur remplit le ME : ~250 octets/min, marge estimée à ~8 h le 27/12 (`zones/coeur-ae2.md`). À régler avant la chaîne, sinon tout le ME se bloque pendant la nuit.
1. Lire au terminal les types qu'il apporte (`mekanism:uranium_ore` exclu) et les octets libres.
2. Même montage que les cellules A et B : 1 cellule 64k neuve (**pas** les 4 composants réservés), filtrée sur ces types, carte de vide et répartition égale, avec déjà 1 objet de chaque type dedans avant de la poser. La mettre dans une case libre du lecteur 8184, sans déplacer les autres. Méthode et pièges : `pieges.md` (« Cellule filtrée neuve »), `zones/coeur-ae2.md`.
3. **Ne filtrer que des minerais bruts de ce mineur.** Jamais un objet déjà stocké en grande quantité, un lingot, une pièce ou un minerai que la fonte attend : le surplus est détruit pour de bon. Un doute sur un type : le laisser hors du filtre et le noter.
4. Contrôle : octets libres relus à 5 minutes d'écart. Si la marge reste sous 24 h, couper le bus d'import du mineur et le dire.
5. Lingots d'uranium : ~1 130 lus le 27/12, donc au moins un paquet est tombé. Relire ; s'ils ne bougent pas en 40 min, regarder le mineur et le câble.

#### B1. Chaîne et recettes (lues dans le jar Mekanism)

| Rep. | Machine | Recette |
|---|---|---|
| — | factory de broyage 8210,68,8045 (en place) | `thermal:sulfur` → `thermal:sulfur_dust` (testé) |
| **Y** | usine d'enrichissement ultime | 1 lingot → 2 yellow cake |
| **O1, O2** | oxydeurs | 1 yellow cake → 250 mB UO |
| **Os** | oxydeur | 1 poussière de soufre → 100 mB SO2 |
| **E** | séparateur électrolytique | 2 eau → 2 H2 + 1 O2 |
| **R** | condensateur rotatif, sens eau → vapeur | 1 eau → 1 vapeur |
| **S3** | infuseur chimique | 2 SO2 + 1 O2 → 2 SO3 |
| **H** | infuseur chimique | 1 SO3 + 1 vapeur → 1 H2SO4 |
| **D** | chambre de dissolution | 1 fluorite + H2SO4 → 1 000 mB HF |
| **U** | infuseur chimique | 1 HF + 1 UO → 2 UF6 |
| **C** | centrifugeuse isotopique | 1 UF6 → 1 combustible |

Soufre : 35 079 au ME et 52 930 fluorites couvrent la campagne (~16 000 de chaque). Aucune source à monter maintenant ; plus tard, le tamisage du sable donne les deux (`exdeorum_sieve_sand.js`). Poussière : **requester 2 048 par lots de 64** (patron sur la factory).

Acide par fluorite = 100 mB × 10^((vitesse − gaz)/8) (code du jar) : **même nombre de cartes gaz et vitesse dans D**, sinon le soufre part jusqu'à 10 fois plus vite.

#### B2. Disposition (quartier Chimie, lot « Machines Mekanism » ; z = sud)

**Relu par la chef sur la carte le 27/12** : les blocs en place sont bien ceux du paragraphe suivant, x8176-8187 y68 z8076-8079 est libre ailleurs. Garder aussi le tuyau y70 z8075, le fournisseur 8183,68,8075, les câbles 8186-8187 z8075 et la pompe : ils servent au HDPE et au sodium.

Les machines se touchent : **aucun tube de gaz**. Dans la zone, la carte du 27/12 montre seulement : oxydeur 8180,68,8078, infuseur 8181, dissolution 8182, centrifugeuse 8181,68,8077, interface 8181,68,8076, flux points 8180 et 8182,68,8077, câbles universels 8180,69,8077 et 8180-8181,69,8078.

y68 :

| x | 8176 | 8177 | 8178 | 8179 | 8180 | 8181 | 8182 | 8183 | 8184 | 8185 |
|---|---|---|---|---|---|---|---|---|---|---|
| z8076 | me | me | me | me | **I1** | me | me | me | me | me |
| z8077 | me+S | | | me+F+ém | **C** | P | me | me+ém | me+L | me |
| z8078 | **Os** | **S3** | **H** | **D** | **U** | **O1** | me+Y1 | | **Y** | **I2** |
| z8079 | P | **E** | **R** | P | **O2** | me+Y2 | me | | | |

me = câble ME ; P = flux point (Bypass Limit, débit 2 000 000) ; I = interface ME ; +S, +F, +L, +Y1, +Y2 = bus d'export sur ce câble ; ém = émetteur. La centrifugeuse fait 2 de haut.

| Bus | Câble | Face | Filtre | Vers |
|---|---|---|---|---|
| S | 8176,68,8077 | sud | `thermal:sulfur_dust` | Os |
| F | 8179,68,8077 | sud | `mekanism:fluorite_gem` | D |
| Y1 | 8182,68,8078 | ouest | yellow cake | O1 |
| Y2 | 8181,68,8079 | ouest | yellow cake | O2 |
| L (+ carte redstone, « actif sans signal ») | 8184,68,8077 | sud | `ingot_uranium` | Y |

2 cartes d'accélération AE2 par bus.

**Arrêts** (montage des émetteurs du mineur) :
- combustible ≥ 2 000 000 mB : émetteur 8179,68,8077 face **est**, contre C ; C en mode redstone « actif sans signal » ;
- yellow cake ≥ 4 096 : émetteur 8183,68,8077 face est, ancre 8184,68,8077 face ouest (coupe L) ;
- les autres machines s'arrêtent seules quand leur sortie est pleine.

#### B3. Faces (tout le reste sur « rien » ; éjection automatique active sur chaque sortie)

| Machine | Entrées | Sortie | Énergie | Améliorations |
|---|---|---|---|---|
| Os 8176,68,8078 | objets : nord | SO2 : est | dessus, sud | 4 vitesse |
| S3 8177,68,8078 | SO2 : ouest (gauche) ; O2 : sud (droite) | SO3 : est | dessus | 1 vitesse |
| H 8178,68,8078 | SO3 : ouest ; vapeur : sud | acide : est | dessus | 2 vitesse |
| D 8179,68,8078 | acide : ouest ; objets : nord | HF : est | dessus, sud | 4 vitesse **+ 4 gaz** |
| U 8180,68,8078 | HF : ouest (gauche) ; UO : **est et sud** (droite) | UF6 : nord | dessus | 5 vitesse |
| C 8180,68,8077 | UF6 : sud | combustible : nord, dans I1 | est | 6 vitesse |
| O1 8181,68,8078 | objets : est | UO : ouest | dessus, nord | 8 vitesse |
| O2 8180,68,8079 | objets : est | UO : nord | ouest | 8 vitesse |
| E 8177,68,8079 | eau : dessus | O2 (droite) : nord ; **H2 : réglé sur « dumping »** | ouest | 1 vitesse |
| R 8178,68,8079 | eau : dessus | vapeur : nord | est | 2 vitesse |
| Y 8184,68,8078 | objets : nord | objets : est, dans I2 | dessus | 1 vitesse |

« Gauche/droite » = les deux couleurs d'entrée de l'écran des faces.

**Énergie** : câbles universels y69, x8176-8184 z8078 (8180-8181 en place, ne pas les casser) et 8181,69,8077 au-dessus du flux point 8181,68,8077. Retirer 8180,69,8077 (la centrifugeuse monte là).

**Eau** : tuyaux mécaniques de base y69 z8079, x8177-8187, raccordés au tuyau en place 8188,69,8079 (pompe 8189,68,8079). Aucun fournisseur ni interface dessous.

**Câble ME** : y68 selon le plan ci-dessus ; il est alimenté par la montée en place 8181,66-67,8076 et par une **seconde montée à poser 8179,66-67,8076** (sur la ligne y66 z8075) : ne pas compter sur I1 pour faire passer le câble. 5 bus + 2 interfaces = 7 canaux : vérifier que la ligne les a.

#### B4. Débit pour 52 mB/t

Par minute : 62 lingots, 125 yellow cake, 31 fluorites, 31 poussières. Une machine de chaque suffit, sauf les oxydeurs à yellow cake (2 × 120/min). O, Os et D vont par durée (100 ticks à 0 carte) ; U, C, S3, H, E, R font 2^vitesse opérations par tick. Calculé ; `mekanismupgradesreborn` peut changer l'effet : mesurer.

**Cartes** : 42 `upgrade_speed` + 4 `upgrade_gas`. 21 vitesse au ME : commander le reste. Recette d'une carte : 2 verres, 2 `alloy_infused`, 1 poussière d'osmium (gaz : poussière de fer). Encoder les deux patrons dans la matrice ; la source automatique d'`alloy_infused` est **à vérifier**. S'il en manque : servir d'abord O1, O2, C, U, Os, D.

#### B5. Objets à préparer

En place, à déplacer ou garder : 1 oxydeur (→ 8181), 1 infuseur (→ U), 1 dissolution (→ D), 1 centrifugeuse (→ 8180,68,8077), 2 flux points.
À sortir du ME : 2 oxydeurs, 2 infuseurs, 1 rotatif, 1 séparateur, 1 usine d'enrichissement ultime, **2 interfaces** (l'ancienne peut servir), 5 bus d'export, 1 carte redstone, 10 cartes d'accélération, 2 émetteurs, 1 ancre, 1 flux point, ~18 câbles ME, 8 câbles universels, 11 tuyaux mécaniques, cartes Mekanism, configurateur.

#### B6. Pose, essais, retour

1. `pi_blocks` sur x8175-8188 y68-70 z8076-8079 : mêmes blocs que ci-dessus, sinon s'arrêter. Vérifier que le chunk x8176-8191 z8064-8079 est forcé ou que le joueur reste près.
2. Démonter les 4 machines, l'interface, les flux points et le câble 8180,69,8077 (objets vides : aimant allumé).
3. Poser énergie, puis eau, puis un maillon à la fois ; **ouvrir la machine et voir le produit avant de poser le suivant** :

| Ordre | Poser | Attendu |
|---|---|---|
| 1 | E, R, tuyaux | O2 dans E, vapeur dans R |
| 2 | Os + bus S | SO2 |
| 3 | S3 | SO3 |
| 4 | H | acide |
| 5 | D + bus F | acide dans D, puis HF |
| 6 | Y + bus L + I2 | yellow cake au ME, arrêt à 4 096 (essayer avec un seuil bas) |
| 7 | O1, O2 + bus Y1, Y2 | UO |
| 8 | U | UF6 |
| 9 | C + I1 | combustible au ME ; essayer l'arrêt avec un seuil bas, puis 2 000 000 |

4. Le seuil « combustible » se règle comme un patron à gaz (`recherches.md` : réservoir, clic droit sur la case, le vider aussitôt).
5. **Fini quand** : combustible +100 000 mB en moins de 3 min, sans geste. Stocké, relié à aucun réacteur.
6. **Retour** : retirer d'abord les bus (la chaîne s'arrête), casser les nouvelles pièces, remettre les 4 machines, l'interface et les flux points aux positions de B2.

### M2 : HDPE

Chaîne des chambres à pression sans passage à la main (faite, `zones/chimie.md`).

### M3 : Water Condenser

**Résultat (27/12) : T1 FINI.** +4 380 875 mB en 298 s sans geste (dryrubber 128 ; une partie vient du tampon accumulé bus arrêté), arrêt vu au seuil d'essai 1 000 B (stock figé 30 s), reprise vue, seuil 100 000 B relu. `controleur` : 70/70 cases, aucun écart (réglages et pièces des câbles non contrôlés par lui). Écarts au plan : 4 ports de fluide nécessaires (3 `small` faits à la table), `tiny` au lieu d'un circuit en y70, bus à 2 cartes de vitesse (2 tombées, rendues au ME). Pièces à la table, pas de patrons. Détail : `zones/gravier.md`. T2 non fait.

L'usine de latex boit l'eau du ME : pendant la mesure, vérifier que `dryrubber` est à son seuil, sinon l'eau affichée monte moins vite.

**Relu par la chef le 27/12.** Cette étape fait le **T1 seulement** ; le T2 (essences) viendra après, dans une autre session.
- Emprise x8207-8209 y68-70 z8120-8122 libre, sol fermé. Câble ME le plus proche : y66 8205, z8117-8121, et 8205,67-68,8121. L'auto-crusher est en x8202-8204 : ne pas y toucher.
- Au ME (bons noms) : 22 `chisel_chipped_integration:factory_blue_framed_circuit` (il en faut 20 au plus), 1 `mob_grinding_utils:tank` sur 4, 30 `actuallyadditions:empowered_diamatine_crystal` (bloc commandable), 6 `common_ore_library:cobalt_ingot` + 204 `exdeorum:cobalt_ore_chunk` (4 → 1 minerai, → 2 poudres), 7 `conductive_conduit`, 5 `enderium_conduit`, 2 `basic_fluid_tank`. À 0 : manasteel, réservoirs trou noir, ports `small` et `normal`. Cobalt nécessaire : ~38 lingots (calculé).
- Manasteel : 1 fer jeté dans le bassin 8181,68,8206 (`recherches.md`), une seule fois, pièce de construction.
- **Structure (lue dans `water_condenser_layout.js`)** : ports de fluide prévus aux 4 coins de y69, ports d'énergie au centre de y68 et de y70, `portsAnywhere(true)`. L'auto-crusher en service a la même option : comparer sa disposition lue et ses blocs réels pour savoir si un circuit suffit à la place d'un port, avant de fabriquer des ports de plus.
- **Place pour l'eau au ME** : la cellule fluide 1k ne tient qu'environ 8 M mB (1 octet = 8 000 mB). Ajouter une cellule fluide **16k** (~130 M mB), filtrée sur l'eau, dans une case libre du lecteur 8185,68,8087. Composant 16k commandable ; ne pas prendre les composants 64k réservés.
- Émetteur : arrêt à **100 000 B** (l'émetteur compte en seaux : 100 M mB). Pour voir l'arrêt sans attendre, régler un seuil bas pour l'essai, puis remettre 100 000 B et relire.
- **Contrôle : +3 000 000 mB d'eau au ME en 5 minutes, sans geste** (625 mB/t = 3,75 M en 5 min), puis arrêt et reprise vus.
- L'eau ne va vers aucun réacteur dans cette étape.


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

### M4 et M5 : détail (étude du 27/12 ; lu dans les jars et `pi_recipes`, **rien testé en jeu, stocks du ME non lus**)

**Découpage, une session chacune, dans l'ordre**

| Étape | Contenu | Fini quand |
|---|---|---|
| S1 | patrons et pièces (M4 + M5) | chaque pièce des deux listes est au ME |
| S2 | plancher, câble ME jusqu'au réacteur, test « le ME marche là-bas » | un objet configuré arrive seul dans une interface posée au réacteur |
| S3 | M4 : SNA en mining dimension, puis postes au nord du réacteur | faces relues à l'écran, fréquences reliées, patrons en attente |
| S4 | M5a : réacteur | « formé », 52 assemblages lus |
| S5 | M5b : turbine et retour d'eau | « formée », 18 pales, 5 bobines, 85 évents, 24 disperseurs, 20 condenseurs |
| S6 | M5c : ordinateur, fils, programme, remplissage, **tous les essais à sec** | chaque ligne du tableau des essais cochée |

M4 ne pourra être dit « fini » qu'à la combustion (M6) : sans déchets, rien ne coule.

**Tenue `hazmat_*` complète, vérifiée avec `pi_inventory`, avant S3 à S6. Aucun combustible, aucun bus de combustible dans ces étapes.**

#### Deux points qui peuvent bloquer (à lever en S2)

**Note de la chef** : le 27/12, des ardoises commandées au ME ont été fabriquées avec le joueur à 187 blocs de l'autel ; le cœur AE2 et la matrice travaillaient donc à cette distance. Bon signe, mais le test de S2 reste à faire.

- **Le ME à 220 blocs** : le réacteur (z7880) est loin du cœur AE2 (z8085-8123), qui n'est pas forcé. Supposé : ses chunks se déchargent quand le joueur est au réacteur, et bus, patrons et requester ne font rien. Test de S2 : une interface au bout du câble, configurée sur un objet courant. Si rien n'arrive : **demander au joueur** de forcer les chunks (cœur AE2 x8176-8191 z8080-8127 et trajet du câble), et s'arrêter.
- **Eau** : le Water Condenser ne tourne que joueur près. Le remplissage (~40 M mB) vient du stock : relire ≥ 45 M mB d'eau au ME avant S6.
- La turbine est à cheval sur deux chunks (z7887/7888). Un seul chargé = turbine défaite ; le programme coupe alors sur l'erreur ou sur la vapeur.

#### S1 : pièces (quantités calculées des recettes lues)

**Stocks lus au ME par la chef le 27/12** : `thermal:lead_ingot` 66 051, `thermal:tin_ingot` 31 643, osmium 65 280, cuivre 86 548, or 283 442, redstone 10 411, lapis 58 430, obsidienne 4 689, fluorite 51 837 ; alliages infused 261, reinforced 98, atomic 18 ; circuits 73 / 50 / 17 / 38 ; briques de pierre 364. **Goulot : l'acier, 37 `thermal:steel_ingot`** pour ~1 400 à faire (un seul acier, celui de Thermal, est accepté partout par le tag). Commander l'acier en premier, par lots, et mesurer le four 8207,68,8045 sur 5 minutes ; s'il est trop lent, l'agrandir (le joueur l'autorise). Ne pas vider le diamant ni la redstone sous 5 000. À 0 : obsidienne raffinée, bronze, poudre de fluorite, toutes les pièces CC:Tweaked.
Ordre : chaînes de base, liste M4, puis liste M5. **Contrôle : toutes les quantités des deux listes au ME**, et 1 pièce de chaque famille recommandée ensuite sans geste.

Méthode : `pi_ae_craft` `dry` sur chaque ligne ; tout ce qui manque de patron en reçoit un (craft : matrice ; machine : fournisseur de la machine). Aucune fabrication à la main (règle 1). Puis une commande par ligne.

**Chaînes de base** (sources : acier, verre, pierre au four 8207,68,8045 ; plomb et étain = `thermal:*` au ME ; osmium, redstone, or, diamant, obsidienne, soufre au ME ; infuseurs et fournisseur avancé d'alliages 8186,69, lignes « alliages » et « circuits » du requester 1 : **quels patrons existent n'est pas noté, le `dry` le dit**) :

| Pièce | Recette |
|---|---|
| `alloy_infused` | infuseur : 1 fer + 10 mB redstone |
| `alloy_reinforced` | infuseur : 1 infused + 20 mB diamant (diamant → enrichissement) |
| `alloy_atomic` | infuseur : 1 reinforced + 40 mB obsidienne raffinée |
| lingot d'obsidienne raffinée | obsidienne → enrichissement → poudre ; infuseur + 10 mB diamant → poudre raffinée ; compresseur à l'osmium (`zones/chimie.md`, z8051) → lingot |
| circuits | basique : infuseur, 1 osmium + 20 mB redstone ; avancé / élite / ultime : alliage infused / reinforced / atomic, circuit d'avant, alliage (en ligne, matrice) |
| `bronze_ingot` | infuseur : 3 cuivre + étain → 4 |
| `dust_fluorite` | factory de broyage 8210,68,8045 : ajouter `fluorite_gem` → poudre au fournisseur 8211 (7/9) |
| `barreaux` (`iron_bars`) | 6 fer → 16 |

**Liste M4**

| Pièce | Nb | Recette (matrice) |
|---|---|---|
| `mekanism:solar_neutron_activator` | 1 | 2 reinforced, 1 HDPE, 2 circuits élite, 1 `steel_casing`, 3 bronze |
| `mekanism:isotopic_centrifuge` | 1 | 6 plomb, 2 circuits ultimes, 1 réservoir chimique basique |
| `mekanism:pressurized_reaction_chamber` | 2 | 4 acier, 1 infused, 2 circuits basiques, 1 `enrichment_chamber`, 2 réservoirs chimiques, 1 `dynamic_tank` |
| `mekanism:quantum_entangloporter` | 4 | 4 lingots d'obsidienne raffinée, 2 circuits ultimes, 2 atomic, 1 `teleportation_core` (4 lapis, 2 atomic, 2 or, 1 diamant) |
| réservoir chimique basique (déchet usé) | 1 | 4 redstones + 4 osmium |
| `mekanism:basic_pressurized_tube` | 1 | 2 acier + 1 verre → 8 |
| `steel_casing` (dans les machines) | 3 | 4 acier, 4 verre, 1 osmium |
| AE2 et Flux | | 2 fournisseurs de patrons, 2 patrons vierges, 10 câbles, 3 points de flux |

Total des intermédiaires M4 (calculé) : 88 infused, 62 reinforced, 36 atomic, 20 / 12 / 12 / 10 circuits basiques / avancés / élites / ultimes, 16 lingots d'obsidienne raffinée.

**Liste M5**

| Pièce | Nb | Fabriquer | Recette |
|---|---|---|---|
| `fission_reactor_casing` | 207 + 19 (ports, adaptateurs) | 57 crafts = 228 | 4 plomb + `steel_casing` → 4 |
| `fission_reactor_port` | 8 | 4 crafts | 4 coques + circuit élite → 2 |
| `fission_reactor_logic_adapter` | 3 | 3 | 4 redstones + 1 coque |
| `fission_fuel_assembly` | 52 | 52 | 6 plomb, 2 acier, 1 réservoir chimique basique |
| `control_rod_assembly` | 13 | 13 | 4 plomb, 4 acier, 1 circuit élite |
| `turbine_casing` | 320 + 184 (évents, valves) | 126 crafts = 504 | 4 acier + 1 osmium → 4 |
| `turbine_vent` | 85 | 43 crafts = 86 | 4 coques + 1 barreaux → 2 |
| `turbine_valve` | 5 | 3 crafts = 6 | 4 coques + circuit avancé → 2 |
| `turbine_rotor` | 9 | 9 | 6 acier, 3 infused |
| `turbine_blade` | 18 | 18 | 4 acier, 1 infused |
| `rotational_complex` | 1 | 1 | 4 acier, 3 infused, 2 circuits avancés |
| `mekanism:pressure_disperser` | 24 | 24 | 4 acier, 4 barreaux, 1 infused |
| `electromagnetic_coil` | 5 | 5 | 4 acier, 4 or, 1 `energy_tablet` (4 redstones, 3 or, 2 infused) |
| `saturating_condenser` | 20 | 20 | 4 acier, 4 étain, 1 seau |
| `ultimate_mechanical_pipe` | 26 | 32 | basique (2 acier + 1 seau → 8), puis 8 + alliage → 8 : infused, reinforced, atomic |
| `computercraft:computer_normal` | 1 | 1 | 7 pierres, 1 redstone, 1 vitre |
| `computercraft:wired_modem` | 3 | 3 | 8 pierres + 1 redstone |
| `computercraft:cable` | ~16 | 3 crafts = 18 | 4 pierres + 1 redstone → 6 |
| vanilla | | | 1 comparateur, 1 levier, 1 bouton, 4 poudres de redstone, 1 torche de redstone (essai) |
| AE2 / Flux | | | ~130 câbles ME, 2 bus d'export (M6 pour le combustible : un seul ici, l'eau), 1 interface (test), 1 **prise** de flux (`flux_plug`), 6 cartes d'accélération |
| plancher et supports | ~260 | | briques de pierre |

Total M5 (calculé) : 1 222 acier, 592 plomb, 413 osmium, 240 redstones, 228 verre, 226 fer, 80 étain, 35 or, 24 seaux ; 172 infused, 42 reinforced, 4 atomic ; 22 / 22 / 17 circuits basiques / avancés / élites ; 57 `steel_casing`, 52 réservoirs chimiques.

#### S2 : plancher et câble ME

**À jour (chef, 27/12)** : le joueur a mis une carte de dimension (terminal utilisable partout) et autorise « Chunk Loading » dès que c'est nécessaire. Ordre :
1. Les points neufs de `plans/chunks.md`, puis lire au ME latex, eau, lingots d'uranium, celestigem avec l'heure.
2. Plancher, câble et test ci-dessous. Le travail au réacteur sert de contrôle de loin : après 5 minutes sur place, relire les quatre stocks.
3. **Si l'interface de test ne reçoit rien** : ajouter un point « Chunk Loading » par chunk qui manque (cœur AE2, trajet du câble), au lieu de demander au joueur, puis refaire le test. **Pas les chunks des réacteurs** (x8256-8287 z7872-7903) : c'est à décider avec le combustible, plus tard.
Stocks : 364 briques de pierre, 137 câbles fluix (il en faudra plus, commandables), 5 points de flux.
Tenue `hazmat_*` complète portée avant de monter sur la plate-forme du réacteur, contrôlée avec `pi_inventory`.

- **Plancher y67** (briques) : x8271-8281 z7872-7890 (209 cases), contre la plate-forme x8270. Au-dessus du vide : aimant allumé, poser depuis la plate-forme en avançant, jamais de trou.
- **Câble ME y66** sous les ponts : depuis le câble principal de l'avenue (x8194 ; **lire où il s'arrête**) jusqu'à 8194,66,7894, est jusqu'à 8271,66,7894, nord jusqu'à 8271,66,7873, montée 8271,67-69,7873. Rangée y69 z7873 : x8271-8279.
- Interface de test sur 8272,69,7873, puis la retirer. Retour arrière : casser du bout vers l'avenue.

#### S3 : M4

**Radiation d'abord** : la config locale dit `radiationEnabled = false`. Vérifier en jeu (infobulle des déchets) ; activée, le QE refuse ces gaz : **s'arrêter**.

**A. Mining dimension** (portail 8192,68,8188). Chunk x8192-8207 z8176-8191 tenu par le flux plug 8199,256,8182 (supposé suffisant). Herbe y255, ciel libre au-dessus : contrôler 8196-8198,256-258,8185.

| Case | Bloc | Réglage |
|---|---|---|
| 8196,256,8185 | QE, fréquence privée `dechets` | gaz : face est en sortie + éjection ; tout le reste « rien » |
| 8197,256-257,8185 | SNA, **face avant à l'est** (posé en regardant vers l'ouest) | gaz : ouest entrée, est (avant) sortie + éjection |
| 8198,256,8185 | QE `po` | gaz : face ouest en entrée ; reste « rien » |

Aucune énergie, aucun tuyau. Un SNA suffit (64 opérations/t au plus, config : 640 mB de déchets/t).

**B. Au nord du réacteur** (y69, sur des briques en y68 ; z7876 = face nord du réacteur, pas encore construit)

| x | 8273 | 8274 | 8275 | 8276 | 8277 | 8278 | 8279 | 8280 |
|---|---|---|---|---|---|---|---|---|
| z7873 | câble | câble | câble | câble | câble | câble | câble | |
| z7874 | | | | point de flux | fournisseur Pu | | fournisseur Po | |
| z7875 | | QE `dechets` | tube | centrifugeuse (2 de haut) | chambre Pu | réservoir déchet usé | chambre Po | QE `po` |

| Bloc | Faces |
|---|---|
| QE `dechets` | gaz : est en entrée ; reste « rien » |
| tube 8275 | relie QE, centrifugeuse et, en S4, le port de déchets 8275,69,7876 |
| centrifugeuse, **avant à l'est** | gaz : ouest entrée, est (avant) sortie + éjection ; énergie : nord |
| chambre Pu | gaz : ouest entrée (Pu), est sortie + éjection (déchet usé) ; objets et fluide : face nord (objets « entrée/sortie » + éjection, fluide « entrée ») ; énergie : dessus (point de flux en 8277,70,7875) |
| chambre Po | gaz : est entrée (Po), ouest sortie + éjection ; nord comme Pu ; énergie : dessus (8279,70,7875) |
| QE `po` | gaz : ouest sortie + éjection ; reste « rien » |
| réservoir 8278 | basique, mode **dumping** (bouton de l'écran) |

Effacer chaque onglet d'un QE neuf (`pieges.md`) ; l'icône du voisin dit quelle face on règle. La centrifugeuse sans carte de vitesse prend 10 mB de déchets/t : à 52 mB/t, elle en prend 10 et le SNA 42, soit à peu près le rapport voulu (198 Pu pour 795 Po). **Ne pas lui mettre de carte** (calculé ; partage du tube à observer en M6).

- Patrons (traitement) : 1 `dust_fluorite` + 1 000 mB d'eau → 1 `pellet_polonium` (fournisseur Po) ; mêmes entrées → 1 `pellet_plutonium` (fournisseur Pu). Fournisseurs bloquants.
- **Arrêt** : ME Requester : `pellet_polonium` 800 par 16, `pellet_plutonium` 200 par 16 (ligne libre, ou le 3e requester prévu par le T7). Plus de commande, plus rien ne sort. Laisser les lignes **décochées** jusqu'à M6.
- Retour arrière : casser les pièces, retirer les patrons ; les QE gardent leur fréquence.

#### S4 : réacteur, coque x8272-8278 y68-74 z7876-7882

Intérieur x8273-8277 z7877-7881 : 13 colonnes là où (x − 8273) + (z − 7877) est pair, assemblages y69-72, barre de contrôle y73. Le reste vide. Ports et adaptateurs, tout le reste en coques :

| Position | Pièce | Mode (configurateur) | Contre |
|---|---|---|---|
| 8274, 8275, 8276,70,7882 (sud) | 3 ports | sortie réfrigérant | valves de la turbine |
| 8274,74,7878 et 8276,74,7878 (toit) | 2 ports | entrée | tuyaux d'eau |
| 8272,70,7879 (ouest) | port | entrée | bus d'eau sur câble 8271,70,7879 |
| 8278,69,7879 (est) | port | entrée (combustible) | câble 8279,69,7879 ; **pas de bus avant M6** |
| 8275,69,7876 (nord) | port | sortie déchets | tube 8275 |
| 8278,70,7879 | adaptateur **A** | « Activation » | brique 8279,70,7879 |
| 8278,70,7877 | adaptateur **T** | « High Temperature » | poudre 8279,70,7877 |
| 8278,71,7879 | adaptateur **L** | « Disabled » | modem |

Ordre : fond y68, puis couche par couche (coque, assemblages), toit en dernier. `pi_place` ne monte qu'à y72 depuis le sol : finir en se tenant sur les murs ou sur un échafaudage provisoire côté ouest (x8271, z7884-7890), retiré à la fin. Câble d'eau : depuis 8271,69,7873, sud jusqu'à 8271,69,7879, puis 8271,70,7879. Retour arrière : couche par couche, toit d'abord (aucun combustible : sans danger).

#### S5 : turbine, coque x8272-8278 y68-82 z7883-7889, puis eau

| y | Intérieur (x8273-8277 z7884-7888) |
|---|---|
| 68 | fond (coques) |
| 69-77 | 9 rotors en 8275,z7886 ; 2 pales par rotor (clic droit avec la pale, au fur et à mesure) |
| 78 | complexe rotatif en 8275,z7886 + 24 disperseurs |
| 79 | 5 bobines : au-dessus du complexe et ses 4 voisins ; les 20 autres cases : condenseurs |
| 80-81 | vide |
| 82 | toit : **25 évents** (arêtes en coques) |

- **60 autres évents** : murs y79-81, les 5 cases du milieu de chacune des 4 faces. Arêtes et coins en coques partout.
- **Valves** : vapeur 8274, 8275, 8276,70,7883 ; énergie 8278,70,7886 avec la **prise** de flux 8279,70,7886 (réseau xFlouu, priorité au-dessus des panneaux) ; lecture 8278,70,7884 (modem). La prise, pas un point : elle fait entrer l'énergie dans le réseau.
- Retour arrière : casser le toit, puis descendre.
- **Eau** (26 tuyaux ultimes, rien d'autre branché) : x8273-8277 z7882 en y79 **et** y80 (10, contre les évents nord) ; puis de 8274,79 et 8276,79 vers le nord z7881→7878 (8) et descente y78→y75 z7878 (8) sur les ports du toit.

#### S6 : ordinateur et fils (y69 = briques x8279-8281 z7876-7882, sauf 8279,69,7879 = câble ME)

| Case (y70) | Bloc |
|---|---|
| 8279,70,7879 | **brique B** (contre A, au-dessus du câble du combustible) |
| 8280,70,7879 | comparateur vers l'**ouest**, mode soustraction (torche avant allumée) |
| 8281,70,7879 | ordinateur, écran vers l'**est** ; la redstone sort par l'arrière (`RS = "back"`) |
| 8281,71,7879 | bouton de réarmement sur l'ordinateur (`BOUTON = "top"`) |
| 8279,70,7877 et 8280,70,7877-7878 | 3 poudres : de T à l'entrée latérale nord du comparateur |
| 8280,70,7880 | 1 poudre : entrée latérale sud |
| 8280,70,7881 | levier d'arrêt d'urgence (levé = coupé) |

- B, fortement alimentée par le comparateur, allume A et donnera le signal au bus de combustible (câble 8279,69,7879, amené par y68 depuis 8279,69,7873 : x8279, y68, z7874→7879). **Aucune poudre contre B** (sinon le comparateur se coupe lui-même).
- Câble CC : modem sur la face nord de l'ordinateur (8281,70,7878) → y71 → 8279,71,7878 → 8279,71,7879, modem contre L. Du même câble : 8281,72,7878 → sud jusqu'à z7884 → ouest → 8279,70,7884, modem contre la valve de lecture. **Clic droit sur les 2 modems** des périphériques jusqu'au message « connected ».
- Contrôle avant programme : `peripherals` montre `fissionReactorLogicAdapter` et `turbineValve` (noms lus dans le jar) ; `lua` puis `peripheral.find("turbineValve").getEnergyFilledPercentage()` répond un nombre.
- Remplissage : bus d'export de fluide filtré eau sur le câble 8271,70,7879, 4 cartes d'accélération ; il reste en place et complète les pertes.

### M6 et M7 : allumage, puis SPS

**Décision du joueur (01/01) : « aucun essaie balance comme ça on verra si ça pete ».** Allumer sans les deux essais non prouvés (partir/revenir, reconnexion) ; le risque de fonte est accepté. Le programme d'arrêt et les paliers restent.

1. **Tenue complète portée, vérifiée avec `pi_inventory`** à chaque session.
2. Poser le bus d'export de combustible sur le câble 8279,69,7879, face ouest (Applied Mekanistics, carte redstone « actif **avec** signal » : il suit la brique B ; relire le réglage à l'écran et voir qu'il ne sort rien ligne à 0). Son débit doit dépasser 1 040 mB/s : à mesurer.
3. Paliers 0,1 / 1 / 4 / 8 / 24 mB/t, chacun stable 10 minutes (température attendue : voir tableau ; eau > 90 % une fois stabilisée). Puis montée vers ~32 (limite électrique avant le SPS) : pastilles, coques.
4. SPS monté (M7) : palier 52, stable 10 minutes. Un arrêt déclenché ou un palier instable : rester coupé et le dire au joueur.

## Sécurité (exigence)

### Tenue
`hazmat_mask`, `hazmat_gown`, `hazmat_pants`, `hazmat_boots` Mekanism, M4 à M7. Radiations Mekanism : 25 + 40 + 20 + 15 = **100 %** (lu). Radiations NuclearCraft : système à part, désactivé en local ; la tenue y compte pour 15 niveaux, pourcentage non lu. Geiger et dosimètre facultatifs. La tenue ne protège pas d'une explosion ; noter l'armure retirée et la remettre.

### Est-ce sûr à 52 mB/t ?

**Contre la perte d'eau : oui, tant que l'ordinateur tourne.** La cuve se vide au pire de 3 % par tick ; avec une coupure à 70 % il reste 23 ticks, et le programme réagit en 2 à 3 ticks. Burn coupé, l'eau restante refroidit.
**Il n'y a pas de second filet indépendant à ce débit** : l'adaptateur « température » ne coupe qu'à 1 200 K, et sans eau le réacteur refroidit trop lentement. Calculé : ~40 % de dégâts à 8 mB/t, fonte possible dès ~18. Si le joueur veut que le réacteur survive même à une panne de l'ordinateur en même temps que de l'eau : **s'arrêter à 8 mB/t** (question 1).

### Câblage (détail en S6)
- Adaptateur « activation » (`ACTIVATION` : le réacteur suit la redstone **à chaque changement**) alimenté par l'ordinateur **à travers un comparateur en soustraction** ; une entrée latérale vient de l'adaptateur « température » (15 à partir de 1 200 K, lu dans le jar), l'autre du levier. Ordinateur cassé ou redémarré, 1 200 K ou levier = ligne à 0.
- L'ordinateur lit réacteur (adaptateur L) et turbine (valve) par modems filaires.
- Le programme coupe aussi quand le réacteur est arrêté par autre chose que lui (levier, température) : le relâchement ne relance rien sans le bouton.

### Programme (`startup.lua`, **non testé** ; noms et méthodes lus dans les jars)

Réglage d'essai `essai` : après 5 s de marche, remplace **une** lecture par une valeur fautive. Il ne peut que couper, jamais assouplir un seuil.

```lua
local RS, BOUTON = "back", "top"
local MAUVAIS = { eau = 0.69, temp = 1001, degats = 1, dechets = 0.81, vapR = 0.51, vapT = 0.71, elec = 0.91 }
local r, t
local function periph()
  r = peripheral.find("fissionReactorLogicAdapter")
  t = peripheral.find("turbineValve")
  return r and t
end

local function coupe(cause)
  redstone.setOutput(RS, false)
  pcall(function() r.scram() end) -- erreur normale si déjà arrêté
  print("ARRET : " .. cause)
end

local function lire()
  local v = {}
  parallel.waitForAll(
    function() v.actif = r.getStatus() end,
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
  local burn, depart, essai = 0.1, os.clock(), settings.get("essai")
  if essai then print("ESSAI : " .. essai) end
  r.setBurnRate(burn)
  redstone.setOutput(RS, true)
  sleep(0.5) -- le comparateur met 2 ticks
  while true do
    local v = lire()
    if essai and os.clock() - depart > 5 then v[essai] = MAUVAIS[essai] end
    local f = faute(v) or (not v.actif and "arrete de l'exterieur")
    if f then return coupe(f) end
    if v.elec > 0.60 then burn = math.max(0.1, burn - 0.1)
    elseif v.elec < 0.40 and v.eau > 0.90 then burn = burn + 0.05 end
    burn = math.min(palier, burn)
    r.setBurnRate(burn)
    sleep(0)
  end
end

redstone.setOutput(RS, false)
local ok, err = pcall(function()
  while not periph() do sleep(1) end
  coupe("demarrage") -- après redémarrage ou rechargement : toujours coupé
  while true do
    repeat os.pullEvent("redstone") until redstone.getInput(BOUTON)
    periph()
    local v = lire()
    print(textutils.serialise(v))
    local f = faute(v)
    if f then print("refus : " .. f) else marche(math.min(52, settings.get("palier", 0.1))) end
  end
end)
coupe(tostring(err)) -- ligne à 0 écrite explicitement ; le terminal reste disponible
```

Palier : `set palier 8`. Montée de 0,05 mB/t par tour : 52 en ~1 à 3 min.

### Essais à sec (tous obligatoires avant le premier combustible ; un seul raté = ne pas allumer)

Armer au bouton, vérifier « actif » à l'écran du réacteur, puis provoquer. Attendu à chaque coupure : brique B éteinte, réacteur inactif, message, et **reste coupé**.

| Essai | Comment sans combustible | Attendu |
|---|---|---|
| Eau, lecture réelle | pendant le premier remplissage, cuve < 70 % : appuyer | refus « eau » |
| Lectures | cuve pleine, appuyer : comparer le tableau affiché aux écrans (eau ≈ 1, température ≈ 300, pourcentages entre 0 et 1, dégâts en %) | identiques |
| Armement | cuve > 90 % | ligne à 1, actif, rien ne brûle |
| Chaque seuil en marche | `set essai eau`, puis `reboot`, armer ; recommencer avec `temp`, `degats`, `dechets`, `vapR`, `vapT`, `elec` | coupure après ~5 s, avec la bonne cause |
| Eau en marche, au réel | couper le bus d'eau, bus d'import provisoire sur un port d'entrée | coupure avant 70 %. Si le port refuse de rendre l'eau : le noter, l'essai `eau` ci-dessus le remplace |
| Adaptateur température | torche de redstone contre la poudre 8280,70,7877 ; la retirer | coupure |
| Levier | lever, puis rabaisser | coupure |
| Modem turbine | casser le modem | coupure |
| Ordinateur | le casser | ligne à 0 |
| Ctrl+T ; `reboot` | | coupé, attend le bouton |
| Partir puis revenir, reconnexion | en marche, s'éloigner (chunk déchargé), revenir | **réacteur inactif**, attend le bouton |

À la fin : `lua`, `settings.unset("essai") settings.save()`, `exit()`, `reboot`, puis un armement normal de 1 min sans message « ESSAI ».

**Fonte** : rayon 8 ; base à plus de 60 blocs, turbine et petit réacteur détruits. **Fuite** : radiation désactivée (à vérifier) = aucune contamination.

## Questions pour le joueur

1. **Accordé** : 52 mB/t par paliers, le joueur savait que tout repose sur l'arrêt automatique. Un seul essai à sec raté : ne pas allumer et le dire.
2. **Accordé** (« scale tout si nécessaire ») : ajouter les panneaux caerium pour retrouver la marge double avant le palier 52.
3. Forcer les chunks (mineur, réacteur, turbine, SPS, SNA, chimie, condenseur, **et cœur AE2 avec le trajet du câble si le test de S2 échoue**) par les flux points ?

(Déjà décidé le 27/12 : alimentation par le ME « par paliers » pour le grand réacteur ; maximum demandé.)

## Lignes à ajouter à `recherches.md`

```
## Antimatière (lu/calculé 27/12 ; `plans/antimatiere.md`)
- Uranium : Void Miner Overworld T3+ sort `mekanism:uranium_ore` (poids 10) ; T6 ≈ 40 minerais/min, 635 000 FE/t. Calculé.
- 1 lingot d'uranium = 2 yellow cake = 1 000 mB de combustible.
- Turbine 7×7 : 18 pales au plus ; débit = évents × 32 000 × remplissage ; pleine d'énergie, elle ne condense plus.
- Réacteur 7×7×7 à l'eau : 373 K + burn × 9,2 K. SPS : coques en pastilles Po et Pu.
- CC:Tweaked : `fissionReactorLogicAdapter`, `turbineValve` ; l'adaptateur « Activation » suit la redstone à chaque changement ; « High Temperature » dès 1 200 K. Évents de turbine : au niveau des disperseurs ou au-dessus. Lu dans les jars.
- Essences 4 → 1 par cristaux `matc` (usure 256 à 2 048). Water Condenser T2 : bloc central supremium, port de sortie normal.
```

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- **M1 fini** (27/12) : mineur (partie A) et combustible sans geste, ~50 000 mB/min (critère 33 300), arrêts yellow cake et combustible vus. Détail : `zones/chimie.md`.
- B0 : 4e lecteur 8185,68,8087 (priorité 20, cellule filtrée) car 8182-8184 pleins ; stock stable sur 7 min.
- Écarts : pas d'ancre ; émetteur du combustible contre le bloc bas de C ; 4 cartes énergie dans C (sinon bridée) ; patron soufre et ligne requester ajoutés.
- Contrôle sur la carte (`controleur`, 27/12) : aucun écart.
- Non vérifié : débit d'uranium (chunks du mineur non forcés), production joueur parti.
- **S1 : pas fini** (27/12) : listes M4 et M5 au ME sauf **3 `computercraft:wired_modem`** (Polymorph : `futura_gray_screen`). Une pièce recommandée par famille arrive sans geste.
- Acier mesuré : ~240/min au four 8207 (suffisant). Posé : infuseur 8178, compresseur 8180, 2e fournisseur du broyeur 8210 (`controleur` : 26/26).
- **S2 fini** (27/12) : 9 points de chunk (`plans/chunks.md`), plancher, câble, interface de test servie (47 briques) puis retirée. Écart : câble par x8267 puis z7882 (sous la plate-forme), pas par x8271 depuis z7894 (pas de sol). Aucun point ajouté sur le trajet du câble.
- **S3 pas fini** (31/12) : SNA et poste nord montés, faces et fréquences réglées, fournisseurs bloquants (`zones/nucleaire.md`, `zones/dimensions.md`). Manquent les 2 patrons et les lignes requester : pastille inexistante, JEI non pilotable ; à faire à la 1re pastille (M6). Radiation non prouvée en jeu (config locale `false`, serveur non lisible ; hazmat portée).
- Décision joueur : un vrai clic sur le bouton Polymorph, ou S6 sans modems filaires (modems sans fil : à étudier, sécurité).
- **S4 (M5a) fini** (31/12) : réacteur formé, 52 assemblages (max 52 mB/t lu), coque 207 + 8 ports + 3 adaptateurs relue case par case par script (pas par `controleur` : chunk déchargé à la base). À sec. Détail `zones/nucleaire.md`. Suite : S5.
- **S5 (M5b) fini** (31/12) : turbine formée (18 pales, 5 bobines, 85 évents, 24 disperseurs, 20 condenseurs lus), 26 tuyaux d'eau, prise de flux (priorité 100). 735 cases sans écart. À sec : passage d'eau, vapeur et énergie non testés. Suite : S6.
- **S6** (31/12) : ordinateur, fils, `startup.lua` posés ; cuve pleine. Essai « température » raté d'abord, **corrigé par un répéteur** (8280,70,7878) puis réussi ; levier, extinction, Ctrl+T, `reboot` et armement normal refaits. Patron du répéteur ajouté à la matrice. Deux points restent non prouvés (ci-dessous).
- Réussis : eau (lecture réelle, cuve vide), lectures (affichage = écran), armement, les 7 seuils `essai`, levier, modem turbine, ordinateur cassé, extinction en marche, Ctrl+T, `reboot`, armement normal 1 min.
- Non faits : eau en marche au réel (le port ne rend pas l'eau, remplacé par `essai eau`). **Partir et revenir : non concluant**, le chunk n'est pas déchargé (retour base et mining dimension ~1 min : réacteur resté actif, programme vivant) ; reconnexion non essayée.
- Écarts : câble du combustible par y66 puis z7883 (le plan y68 bute sur la brique de la chambre Po) ; ordinateur nommé pour garder son programme.
- **M6 pas fini** (01/01) : bus de combustible posé et réglé (filtre fuel, « actif avec signal », 4 vitesse), ne sort rien ligne à 0. Paliers 0,1 / 1 / 4 mB/t actifs : 100,9 / 109,2 / 136,7 °C, dégâts 0 %, eau pleine ; 0,1 et 1 relus après 10 min, **4 non relu après 10 min**. Restent 8, 24, ~32, pastilles, patrons, requester. Arrêt : 2 morts (creeper sur le pont, puis Mutant Zombie au réacteur).
- Bus : écran ouvert par `press use` sans relâcher (le relâchement le referme), brique B retirée puis remise.
- **M6 arrêté** (01/01, 2e session) : palier 8 tenu 10 min (173 °C) ; 24 non tenu (électricité). **Radiation active** : le plan M4 est faux (QE `dechets`/`po` et réservoir basique refusent ces gaz). Pu : 10 pastilles, patron et ligne faits, chambre bloquée par le combustible usé (tonneau radioactif à la place du réservoir 8278, puis vider l'eau avec 2 poudres). Po : attend la décision sur la place du SNA.
