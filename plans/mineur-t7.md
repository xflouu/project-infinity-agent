# Lot : mineur Void T7 (`voidminers:amethystine_miner`) par une commande au ME

Écrit par la session d'étude le 27/12/2026 (lu : `pi_recipes`, KubeJS, jars, configs ; **rien testé en jeu**). Quartiers : Cœur AE2, Fonte (morceau 1), puis Ferme/Mystical, Crafts géants, Nucléaire. Fiches à lire pour le morceau 1 : `zones/coeur-ae2.md`, `zones/fonte.md`.

**Le point dur : le gaz shining demande de l'antimatière**, donc un étage nucléaire entier (décidé, voir plus bas). Les morceaux 1 à 4 avancent sans l'attendre.

## Ordre des morceaux

| # | Morceau | Décision du joueur ? | Commande de contrôle |
|---|---|---|---|
| 1 | Pièces de structure + diamant blanc | **non** | voir « Pose » |
| 2 | Éclipse (goo T4 sur bloc de netherite, sans cristal de temps ni crusher) | **non** | 4 `justdirethings:eclipsealloy_ingot` |
| 3 | Ferme de goo → `blockbreakert2` (**à poser avant le 2** : même goo) | **non** | 2 `justdirethings:blockbreakert2` |
| 4 | Essences + Mechanical Empowerer → `element_ingot` | **non** | 9 `kubejs:element_ingot` |
| 5 | Black iron + Elite Package Crafter 7×7 | décidé : automatiser | `elite_crafter` posé, mineur T7 « craftable » |
| 6 | Antimatière → shining | décidé : oui | 6 `kubejs:shining_alloy_block` |
| 7 | Contrôleur T7, pose dans le Nether | décidé : à la place du T6, après 5 et 6 | **1 `voidminers:amethystine_miner`** |

## Besoin (un T7)

- Structure : 44 `amethystine_frame`, 25 `glass_panel`, 12 modificateurs (quête « Tier 7 »).
- Contrôleur 7×7 (lu) : 13 verres, 2 `caerium_miner`, 11 `amethystine_block`, 9 `element_ingot`, 4 `eclipsealloy_ingot`, 2 `blockbreakert2`, 6 `shining_alloy_block`, 2 `white_diamond`.
- Les 2 `caerium_miner` : 4 `phantom_breaker` (8 membranes, 47 au ME), 16 `caerium_block`, 4 blocs thermonucléaires… → **10 blocs thermo au total** (6 au ME, usine automatique).
- Améthystine ≈ 320 cristaux (16 366 au dernier relevé noté dans `mineur-t6.md`).

## Comparaison

| Voie | Débit par machine | Coût et énergie | Entrées, déjà automatiques ? | Tourne sans geste ? | Source |
|---|---|---|---|---|---|
| **Diamant blanc** A. mineur T6 (déjà en place) : `white_diamond_nether_ore` (Nether, T5+) puis four | poids 4, comme les autres gemmes | 0 | minerai déjà rangé (filtre A, 16 `*_nether_ore`) | **oui**, patron de four seul | lu `add_voidminers.js` |
| B. Actually Additions, lentille de minage | non lu | énergie | pierre | montage à faire | lu `add_laser.js` |
| C. Mineur en Overworld (T2+, poids 8) ou End T7 | meilleur poids | un 2e mineur | — | oui | lu |
| **Éclipse** A. goo T4 sur bloc de netherite, sur la ferme de goo | 4 800 ticks (4 min) → 3-4 bruts ; 4 lingots ≈ 8 min | 1 bloc (9 lingots = 12 débris après triplement) pour 3-4 bruts, 0 FE | netherite oui (patron à vérifier) | **oui** (plans AE2 + Clicker) | lu jar |
| B. crusher T2 en place : 64 blocs netherite + 8 `time_crystal` + goo T4 (gardé) → 256 bruts | 4 ticks, 160 000 FE | 576 lingots de netherite par lot, 64× trop | cristal : `budding_amethyst` (table Avaritia, hors linker) + goo T4 puis récolte à monter | non sans une 2e usine | lu |
| C. crusher T1 : 16 blocs + 4 cristaux → 64 | — | 2e crusher à monter | idem B | non | lu |
| **Celestigem / ferricore** A. goo sur bloc de diamant / de fer | 4 min / 2 min par bloc et par face, 3-4 par bloc | diamant et fer au ME | oui | **oui** | lu, celestigem testée |
| B. Awakening Altar / Draconic | consomment la celestigem, ne la font pas | — | — | — | `pi_recipes` |
| C. graine Mystical ou autre source | aucune trouvée pour ces deux gemmes | — | — | — | grep KubeJS |
| **Nourrir la goo** A. Clicker T1 + bus d'export | relance après chaque mort (10 % par conversion, config) | T4 : 1 `sculk` = 4 `echo_shard` pour ~10 conversions | tamis n° 2 (echo 3,5 % × 16 par cycle) | **oui** | lu jar + config |
| B. clic à la main | — | — | — | non | — |
| C. `cyclic:user` | recette refaite par le pack, non lue | énergie ? | — | non vérifié | lu scripts |
| **Essences** A. Botany Pots élite (`inferium_farmland` obligatoire) | **2,9/min par pot** (mesuré eau et terre ; 1 800 ticks ÷ 2 ÷ 1,1 ×2) : 360 en 124 min à 1 pot, **62 min à 2** | 0 FE ; graines (agglomeratio + inferium + graine palier 1) | oui après les graines | **oui** (tiroirs → ME) | lu jar, mesuré |
| B. Essenceforge T1 | 64 essences / 400 ticks, 3 types au plus | 1 M FE + 100 mB d'ether gas, multibloc 5×5 | ether gas : aucune source montée | non aujourd'hui | lu |
| C. farmland Mystical en terre + récolteuse | plus lent que le pot, non chiffré | — | — | partiel | non chiffré |
| **Shining** A. nucléosynthèse : thermo enrichi + antimatière du **SPS** | 1 mB d'antimatière par enrichi, 2 000 ticks par lot de 9 | voir « Antimatière » | non | oui, une fois monté | lu |
| B. idem, antimatière de l'Event Horizon (mm) | 4 000 polonium → 5 mB | exige déjà un nucléosynthétiseur (donc 2 pastilles) + 2,14 G FE par cycle | non | oui | lu |
| C. pastilles en butin (table FTB « mythic » ; une récompense de quête) | aléatoire / unique | 0 | non | **non** | lu `ftbquests` |

**Retenu** : diamant A, éclipse A, celestigem A, Clicker A, essences A (2 pots par élément), shining A (seule voie durable). **Plus tard** : Essenceforge (T2+), Event Horizon.

### Antimatière (calculé)

6 blocs shining = 8 640 mB d'infusion = 216 `enriched_shining` = 216 mB d'antimatière. Le nucléosynthétiseur lui-même coûte 2 pastilles = 2 000 mB. Total ≈ **2 216 mB = 2,2 M mB de polonium** (1 000 par mB, config) **= 22 M mB de déchets** (10 pour 1) = autant de combustible brûlé, et ≈ 900 G FE au SPS (≈ 9 h du surplus actuel). Notre réacteur est limité à 0,1 mB/t (max 1) : impossible avec lui. Il faut un grand réacteur, ~44 000 yellow cake (supposé : 500 mB chacun ; les 2 tamis font ~3,5 lingots/min), turbine ou sodium, SNA, SPS. **C'est un lot de plusieurs sessions, avec un risque de fonte.**

### Black iron et crafter 7×7 (calculé)

`elite_table` (5×5, sort du crafter avancé) : 12 `elite_component`, 2 `elite_catalyst`, 4 netherite, 4 `infused_diamond`, 2 `advanced_table`, 1 bloc de dragonstone. `elite_crafter` (3×3) : elite_table, 2 composants, 4 black iron, 1 `me_package_component`, 1 catalyseur redstone.
Black iron ≈ 51 (elite) + 110 (2 tables avancées à la chambre de pression) − 24 au ME = **~137, soit 3 crafts** : 3 `wyvern_core` (3 nether stars), 12 `compressed_slate` (autel à la main), 12 HDPE (chambres à la main). `infused_diamond` : dimensionalshard du tamis ou de la table 3×3. **Bloc de dragonstone : source non vérifiée** (commerce elfique). Voies comparées : Elite 7×7 (retenue), Ultimate 9×9 (plus cher), Advanced 5×5 en place (ne lit pas le 7×7), table à la main (interdit).

### Énergie du T7 (config ; facteurs vérifiés sur le T6 et la quête)

Base 6 000 FE/t × facteur de chaque modificateur (améthystine : objet ×1,8 pour ×2,1 objets ; vitesse ×1,22 pour ×0,78 durée ; caerium énergie ×0,75).

| Réglage (12 modificateurs) | FE/t | Objets/min | Demande totale si le T6 est retiré / gardé | Panneaux à ajouter (règle 4, ×2) |
|---|---|---|---|---|
| **8 objet + 2 vitesse + 2 énergie (conseillé)** | **~554 000** | ~1 870 | 955 000 / 1 590 000 | 0 / 2 caerium |
| 10 objet + 2 énergie | ~1 205 000 | ~5 000 | 1 606 000 / 2 241 000 | 2 caerium / 3 caerium |
| optimal de la quête | 2 593 000 | ~5 700 | — | trop pour aujourd'hui |

Aujourd'hui : production ~2 411 000, demande 1 036 001 (T6 : 634 989, ~1 720/min).

## Usine

| Étape | Machine et position | Entrée amenée par | Sortie rangée par | Arrêt au seuil |
|---|---|---|---|---|
| Cadres, modificateurs, blocs d'améthystine, vitres (M1) | Assembler Matrix, x8184-8189 y68-73 z8108-8113 | ME | matrice | à la commande |
| Diamant blanc (M1) | four netherite 8207,68,8045, fournisseur 8208,68,8045 | ME (minerai du T6) | fournisseur, comme les autres cuissons | à la commande |
| Goo : ferricore, celestigem (M3) | goo T4 8168,69,8074 ; faces est (fer) et ouest (diamant) | interface du ME → sous-réseau rouge → plan de formation ; `sculk` par bus d'export → Clicker | plan d'annihilation → sous-réseau bleu → storage bus → interface → ME | level emitter → toggle bus (ferricore brut < 32, celestigem < 16) |
| Éclipse (M2) | face nord de la même goo (netherite), puis four 8207,68,8045 | idem | idem ; four → ME | emitter `raw_eclipsealloy` < 16 ; requester 4 lingots |
| Essences (M4) | 7 pots élite neufs + eau existante, Ferme z8137 et z8134 | — | tiroirs → contrôleur 8189,68,8140 → ME | tiroir plein |
| Element ingot (M4) | Mechanical Empowerer T1 x8151-8157 z8078-8080 | fournisseur 8150,69,8079 (bloquant), 4 patrons | bus d'import 8158,69,8079 ; matrice pour le shapeless | à la commande |
| Contrôleur T7 (M5-M7) | Elite Package Crafter 8183,68,7951, linker 8185,68,7951 | linker | le crafter, au ME | à la commande |

- Commande de contrôle (lot entier) : **1 `voidminers:amethystine_miner`**, sans geste.
- Gestes manuels restants : pose des blocs ; **à la pose seulement** : 1re relance de la goo (1 `sculk`, avant que le Clicker existe), 4 seaux de lave et 4 d'eau pour les graines, 8 `minecraft:grass` (herbe courte) s'il n'y en a pas au ME. Antimatière : voir son plan. Plus de `budding_amethyst` ni de cristal de temps.

## Emplacement

- Case de la maquette : M1 aucune machine neuve (Cœur AE2 et Fonte en place). M2-M3 : **Chimie, module 2, lot sud** (x8163-8173 z8068-8079, prévu pour Powah sur la maquette ; le lot nord est pris par le latex). M4 : pots en **Ferme** module 1 ; Empowerer en **Chimie, module 2, lot sud** (emplacement maquette, x8151-8157 z8078-8080). M5 : Crafts géants, module 0, lot sud, **8183,68,7951**. M6 : quartier Nucléaire (maquette : 4 fissions 7×7×7, SPS, Event Horizon). M7 : Nether, à la place du T6 ou à côté (décision).
- Agrandissement : crafters tous les 2 blocs vers l'ouest sur z7951 (`zones/crafts.md`) ; le fournisseur étendu du four laisse 27 cases de patrons. Goo : 2e goo en **8162,69,8074** (même motif, troncs prolongés vers l'ouest), la face sud de la 1re est au Clicker, le dessus reste libre. Pots : z8134 x8185-8188. Empowerer : le 2e en z8073-8075 (même module).
- À démonter et nettoyer : M1 rien. M7 si remplacement : mineur T6 (Nether x1013-1021 y9-15 z1029-1037), pièces au ME, `zones/dimensions.md` à jour.

## Pose

### Morceau 1 : pièces et diamant blanc (aucun bloc posé)

**État lu au ME par la chef le 27/12** : `silentgems:white_diamond` 1 (fournisseur du four déjà étendu, point c à relire seulement), `voidminers:amethystine` 63 950, `voidminers:caerium_frame` 20, `glass_panel` et `caerium_energy_modifier` commandables. Pas de patron pour : `amethystine_frame`, `amethystine_item_modifier`, `amethystine_speed_modifier`, `amethystine_block` (tous `voidminers:`). 1 seul patron vierge au ME. **Garder les pièces au ME** : elles attendent la pose du T7.

1. **Disposition** : terminal d'encodage 8185,69,8093 ; matrice ouverte en 8187,69,8113 ; fournisseur du four **8208,68,8045** (plein, 9/9), four 8207,68,8045 ; on y accède par z8046. Chunk x8208+ non confirmé forcé : rester à côté pendant la commande.
2. **Objets** (stocks à lire) : ~5 patrons vierges ; 1 `expatternprovider:pattern_provider_upgrade` (2 `ae2:capacity_card` + 1 `engineering_processor`).
3. **Ordre et retour arrière** :
   a. `pi_ae_craft` dry : 44 `amethystine_frame`, 25 `glass_panel`, 8 `amethystine_item_modifier`, 2 `amethystine_speed_modifier`, 2 `caerium_energy_modifier`, 11 `amethystine_block`, 2 `silentgems:white_diamond`. N'encoder que ce qui manque (patrons de craft → matrice). Les modificateurs améthystine demandent les caerium, le cadre le cadre caerium.
   b. `pi_ae_stock` : `white_diamond_nether_ore` > 0. S'il est à 0, s'arrêter et le noter (le T6 en sort au cycle).
   c. Clic avec l'amélioration sur le fournisseur 8208,68,8045 → fournisseur étendu (36 cases). Relire les 9 patrons : ils doivent y être encore (**supposé**). Encoder en traitement : 1 `silentgems:white_diamond_nether_ore` → 1 `silentgems:white_diamond`, le ranger là.
   - Repli si l'amélioration échoue : fournisseur ME en 8207,69,8045 (sur le four, face d'entrée) + câble verre fluix 8208,69,8045 pour le relier ; vérifier à la carte que le résultat revient au ME, sinon tout retirer.
4. **Fini quand** : la liste du point a, commandée pour de vrai, arrive sans geste ; une cuisson d'acier ou de verre passe encore (four intact).
- Commande de contrôle du M1 : **2 `silentgems:white_diamond` + 44 `amethystine_frame` + 8 `amethystine_item_modifier` + 2 `amethystine_speed_modifier`**.

### Morceaux 2 à 4 (étude du 27/12 : lu jars, scripts, `pi_recipes`, `pi_blocks` ; rien testé en jeu)

**Note de la chef** : les 2 requesters sont pleins (`zones/foregoing.md`) ; en poser un 3e à côté pour l'éclipse, le sculk et le plastique (64 par 16). Le fournisseur étendu du four est fait. Herbe courte : le bassin de mana (8181,68,8206) la double (`botania:mana_infusion/grass`, 1 → 2, lu ; catalyseur à vérifier), donc 1 seule suffit pour démarrer.

Ordre : **3, 2, 4**. Fiches : `zones/chimie.md`, `zones/fonte.md`, `zones/gravier.md` (M3, M2), `zones/ferme.md` (M4), `zones/coeur-ae2.md`. Aimant allumé (vide à l'ouest de x8175). Avant de commander : `pi_ae_stock`, puis `pi_ae_craft` dry ; n'encoder que ce qui manque.

#### M3 : ferme de goo, puis `blockbreakert2`

**Déplacé par la chef le 27/12** : l'usine de latex occupe maintenant x8160-8174 z8043-8059 (`zones/foregoing.md`). Tout le montage est retourné autour du câble z8062, donc nord et sud sont échangés par rapport à l'étude. Emprise vide à contrôler avant de poser. Stocks lus au ME : 177 echo, 106 shriekers, 54 `rotten_flesh`, 0 sculk, 1 380 `dragon_breath`, 2 379 perles, **1 `justdirethings:gooblock_tier3` déjà fait** : il ne manque que la goo T4, les goo T1 à T3 sont à sauter.

**Arbre** (→ source) :
- Goo T4 (×1) = 4 `sculk` (4 `echo_shard` chacun, grille 2×2) + 2 `sculk_shrieker` + 2 echo + goo T3. Echo et shriekers : **sortie du tamis T3 n° 2** (end stone broyée), arrêté quand azure silver ≥ 2 048 : s'il manque des echo, le faire tourner. Il faut 18 echo + 4 par relance.
- Goo T3 = 4 perles d'ender + 2 end stone + 2 `dragon_breath` + goo T2 (tamis, HNN dragon). T2 = 4 poudres de blaze (HNN blaze) + 2 redstone + 2 verrues (`nether_prediction`) + goo T1. T1 = 4 argile + 2 sucre + 1 terre + 2 `rotten_flesh`. **Regarder d'abord au ME et dans l'inventaire s'il reste une goo T1-T3** (aucune T3 posée à 160 blocs). `rotten_flesh` : stock non lu ; à 0 = manquante, demander à la chef.
- Clicker T1 = 4 lingots de ferricore, 2 lapis, dispenser, redstone, œil d'ender. Breaker T1 = 4 ferricore, diamant, 2 lapis, observer, redstone. Breaker T2 (×2) = chacun 4 celestigem, 3 yeux, 1 redstone, 1 breaker T1.
- AE2 : 3 plans de formation, 3 d'annihilation, 3 toggle bus, 3 level emitters, 2 storage bus, 2 interfaces, 2 fibres de quartz, 1 bus d'export, 1 carte de fabrication, câbles verre **blanc, rouge, bleu** ; pierre lisse.
- Patrons : goo T1-T4, sculk (matrice) ; raw ferricore → lingot et raw eclipsealloy → lingot (four 8208,68,8045, étendu au M1) ; Clicker et breakers (matrice).

**Correction de la chef (27/12), à lire avant la disposition : le réseau rouge change.** Le plan de formation simple ne pose que ce qu'on pousse dans son réseau (vu à l'usine de latex, `zones/foregoing.md`). Donc :
1. Les 3 plans de formation sont des **`expatternprovider:active_formation_plane`** (plan simple + bus d'export + processeur d'ingénierie), filtrés chacun sur son bloc. Ils puisent directement au ME. Ils n'acceptent pas la carte redstone (lu dans le jar) : les toggle bus restent donc utiles.
2. **Supprimer** l'interface rouge 8167,66,8071, son storage bus, la carte de fabrication et la fibre de quartz de 8169,66,8072. À la place, câble **fluix** en 8169,66,8071 : il relie le tronc rouge au réseau principal. Les câbles rouges ne servent plus qu'à séparer les branches derrière chaque toggle bus.
3. Les blocs doivent être en stock au ME : **3e requester** à côté des deux autres (`zones/coeur-ae2.md`, case à choisir sur la carte), lignes `iron_block`, `diamond_block`, `netherite_block` 4 par 4, `sculk` 8 par 4, `justdirethings:eclipsealloy_ingot` 4 par 4, `industrialforegoing:plastic` 64 par 16. La ligne netherite et l'éclipse seulement au M2.
4. Le storage bus bleu est **filtré** sur les produits bruts des 3 minerais (noms lus à la première récolte) : c'est ce filtre qui empêche l'annihilation de reprendre le bloc de fer, de diamant ou de netherite.
5. Poser et réussir **la face fer seule** avant les deux autres. Pas de geste d'ajout de `sculk` après la première relance.

**Disposition** (sol y67 pierre lisse x8163-8173 z8068-8079, plus x8170-8174 z8062-8067, à poser au-dessus du vide). Le sol est percé seulement aux montées.
- Goo **G = 8168,69,8074** (rien dessous). Clicker **8168,69,8075**, face vers le nord (contre G).
- Cibles : fer **8169,69,8074** ; diamant **8167,69,8074** ; netherite **8168,69,8073** (M2).
- Plans d'annihilation (bleu) : câble en y68 sous chaque cible, plan sur sa face haute ; montées y66-68 en (8169,z8074), (8167,z8074), (8168,z8073). Tronc bleu y66 : z8075 x8167-8169, plus 8168,66,8073-8074.
- Plans de formation (rouge), filtrés chacun sur son bloc : 8170,69,8074 (face ouest), 8166,69,8074 (face est), 8168,69,8072 (face sud) ; montées y66-69 sous eux. Tronc rouge y66 : z8072 x8166-8170, puis 8170 et 8166 z8073-8074.
- Toggle bus : fer sur 8170,66,8073 (face sud) ; diamant sur 8166,66,8073 (face sud) ; netherite sur 8168,66,8072 (face haute).
- Blanc (réseau principal) y66 : le câble existant z8062 va jusqu'à 8175 (lu) ; le prolonger en **fluix** z8062 x8171-8174 (M4 le continue), puis blanc x8171 z8063-8077 ; tronc z8077 x8165-8171 ; x8165 z8073-8077 ; z8070 x8167-8171.
- Emitters (sur le blanc, contre le toggle) : fer 8171,66,8073 face ouest ; diamant 8165,66,8073 face est ; netherite 8168,66,8071 face sud (câble depuis 8168,66,8070).
- Interface bleue (sortie, sans config) **8169,66,8076** ; storage bus sur 8169,66,8075 face sud.
- Interface rouge (entrée) **8167,66,8071** : carte de fabrication, 1 bloc de fer, 1 de diamant, 1 de netherite ; storage bus sur 8167,66,8072 face nord.
- Fibres de quartz : sur 8167,66,8075 face sud (blanc 8167,66,8076) et 8169,66,8072 face nord (blanc 8169,66,8071).
- Sculk : montée blanche 8168,66-69,8076 ; bus d'export sur 8168,69,8076 face nord → Clicker, filtre `sculk`.
- **Règle de couleur** : un câble fluix se branche à tout, ne jamais en poser au sud du z8062, sauf 8169,66,8071 (correction 2) ; blanc, rouge et bleu ne se branchent pas entre eux.

**Pose** (chaque point réversible : casser, les pièces reviennent au ME) :
1. `pi_blocks` sur x8163-8176 y66-70 z8062-8079 : doit être vide hors z8062 x8175+. Sinon s'arrêter.
2. Sol, puis blanc, puis bleu, puis rouge (sans les plans). Relire la carte.
3. Interfaces, storage bus, fibres. Contrôle : chaque câble est à sa place et de la bonne couleur (`pi_blocks`).
4. Émetteurs (« émet sous le seuil ») et toggle bus. Raw ferricore < 32, celestigem < 16, `raw_eclipsealloy` < 16.
5. Goo T4, puis Clicker (pas encore fait : clic droit une fois avec 1 `sculk` sur la goo).
6. Plan d'annihilation est, puis plan de formation est : un bloc de fer apparaît, devient minerai en 2 min, est récolté. **Vérifier que le bloc de fer n'est pas cassé par l'annihilation** ; sinon retirer ce plan et s'arrêter.
7. Ferricore → Clicker + bus `sculk` (requester : 8 sculk). Réglage Clicker : clic droit, sur le bloc, redstone ignorée (supposé par défaut). Contrôle : la goo meurt puis revit sans geste (au plus ~10 conversions).
8. Faces diamant, puis netherite (M2). Commander les breakers.

**Débit (calculé)** : breakers T2 : 8 celestigem = 3 blocs = 12 min ; les ~12 ferricore (2 breakers T1 + Clicker) : 4 blocs = 8 min.
**Contrôle sans geste** : **2 `justdirethings:blockbreakert2`** au ME, et le stock de celestigem remonte seul à 16.
**Si ça bloque** : goo morte = echo épuisé ou bus ; plan inactif = fibre de quartz ou toggle ; le Clicker sur goo vivante ne doit rien faire (non testé).
**Chunks** : x8160-8175 z8064-8079 non forcé : marche joueur près. Les forcer (point de flux « Chunk Loading ») : à demander au joueur.

#### M2 : éclipse (face nord de la même goo)

**État lu par la chef le 27/12** (carte et ME) : ferme en service, `zones/goo.md` fait foi pour les positions (sa section « M2, place gardée » remplace la ligne « Pose » ci-dessous). Au ME : 2 424 débris antiques, 282 850 or, 0 `netherite_block` (commandable), 104 shriekers, **3 `echo_shard`**, 1 plan d'annihilation. Plans de formation : actifs seulement.
1. Compléter d'abord le filtre du storage bus bleu avec `raw_eclipsealloy` ; poser le plan d'annihilation seulement après. Vérifier que le bloc de netherite n'est pas repris. Lire le nom exact du produit brut au ME avant de régler l'émetteur.
2. **Bloc de `sculk` 8168,70,8074** : la carte le montre encore au-dessus de la goo, alors que la session M3 dit l'avoir retiré. Le retirer s'il y est, sans toucher à la goo.
3. **Écho** : le tamis n° 2 s'arrête sur le seul azure silver (`zones/gravier.md`, export 8210,69,8091, émetteur 8209,69,8091). Ajouter un 2e émetteur `echo_shard` < 64 contre le même bus, côté libre, pour qu'il tourne si l'un **ou** l'autre manque. Voir l'écho monter, puis l'arrêt avec un seuil d'essai. Si l'azure silver monte trop vite pour la place du ME, le noter.

- Arbre : goo T4 (M3) + blocs de netherite (9 lingots : 4 débris→scraps ×3 et 4 or par lingot, chaîne testée ; patron du lingot et du bloc à vérifier) → `raw_eclipsealloy` → four.
- Pose : plan d'annihilation 8168,68,8073, puis plan de formation 8168,69,8072 ; ligne `netherite_block` 4 par 4 au requester 3. Requester : 4 `eclipsealloy_ingot`.
- Arrêt : emitter `raw_eclipsealloy` < 16 (le dernier bloc posé finit sa conversion). Retour : retirer le plan de formation.
- **Contrôle sans geste** : **4 `justdirethings:eclipsealloy_ingot`** au ME (2 conversions ≈ 8 min), puis le stock de brut remonte.
- Le crusher T2 n'est pas touché : pas de patron à ajouter à son fournisseur.

#### M4 : essences, puis `element_ingot`

**Contrôle de la chef après M4a (27/12)** : la recette demande `mysticalagriculture:earth_essence` (script lu), et il y en a **0**. Les pots 8183 et 8184 z8134 portent `dirt_seeds`, l'ancienne graine de l'argile. Feu et air : 56, eau : 2 326.

**M4b, dans cet ordre**
1. **Terre** : 8 `earth_agglomeratio` (1 `grass`, 1 gravier, 1 terre, 1 argile ; 8 terres au ME, tout juste), 2 `earth_seeds` (`kjs/mysticalagriculture_earth_seeds`), à la place des 2 `dirt_seeds`. Ne pas toucher au pot 8185 z8137 (argile). Voir `earth_essence` monter au ME.
2. **Cobalt : le goulot, 4 lingots au ME, 0 morceau, ~54 à prévoir.** Relire le besoin exact. Source connue : netherrack broyée au tamis (`recherches.md`, `zones/netherrack.md`), mais les 2 tamis à uranium s'arrêtent sur l'uranium. Le rendre automatique avec un seuil : émetteur `cobalt` en plus de celui de l'uranium, ou ligne netherrack broyée au tamis T3. 1 084 netherracks au ME ; si ça ne suffit pas, dire d'où vient la suite.
3. **Autres pièces de l'Empowerer** (tableau ci-dessous). À 0 au ME : dark steel, end steel, poudre de charbon, manasteel, colorant vert clair ; 1 enderium, 4 end stone. En stock : charbon 143 170, obsidienne 5 000 (ne pas descendre sous 2 000), émeraude 54 758, slime 2 625. Patrons d'abord, une commande par pièce.
**Fini quand** : `earth_essence` monte seule, et toutes les pièces de l'Empowerer sont au ME, une de chaque famille recommandée sans geste. **M4c** (autre session) = pose et lingots.

**Découpage (chef, 27/12)** : **M4a** = graines, 7 pots, tiroirs, rangement au ME ; **M4b** = Empowerer et lingots, dans une autre session, pendant que les pots poussent.
- 20 `minecraft:grass` au ME (lu) : 8 pour les graines de terre, le reste gardé pour l'émeraldique du M4b.
- **M4a fini quand** les quatre essences montent au ME sans geste (débit mesuré sur 5 minutes) et que l'arrêt est dit : tiroir plein ou seuil, sans rien qui déborde.
- Chunk des pots (x8176-8191 z8128-8143) : lire s'il est forcé ; sinon, point de flux « Chunk Loading » (autorisé), noté dans `plans/chunks.md`.
- **M4b** : l'Empowerer est dans les chunks x8144-8159 z8064-8079 et z8080-8095, pas forcés : 2 points de plus. La ligne « commander joueur près » ne vaut plus.

**Besoin** : 9 `element_ingot` = 9 lingots de chaque élément = **360 essences de chaque** + 36 fers. **2 pots par élément, ~62 min** (eau : 1 existe, sert aussi à l'argile).

**Graines** (7 à faire : 2 feu, 2 air, 1 eau, 2 terre). Chacune = 4 agglomeratio + 4 essences d'inferium + 1 `tier1_crafting_seed` (4 `prosperity_shard`, 4 inferium, 1 base = 4 shards + graine de blé). Stocks largement suffisants (3 144 shards, 20 919 inferium). Agglomeratio 2×2 : gravier + terre + argile + un 4e : feu = seau de lave, eau = seau d'eau, air = fiole de verre, terre = `minecraft:grass`.
- Après la 1re graine de feu, le seau de lave se crafte (4 `fire_essence` + seau) : à la main, 4 seaux de lave seulement.
- **Herbe courte** : lire le stock. À 0, poser feu, air, eau et noter la question pour le joueur (cisailles, une fois). Voie automatique non trouvée.

**Pots** : élite à entonnoir (1 perle, 2 `metal_iron_bolted`, pot en terracotta, entonnoir), un tiroir framed 4 cases dessous, sol `inferium_farmland` (1 essence d'inferium + 1 farmland ; farmland = houe + terre ; si le patron de la houe ne s'encode pas, craft à la main une fois par pot). Encoder pot et plaque.

| Tiroir y68 / pot y69 | Graine |
|---|---|
| 8181, 8182 en z8137 | feu |
| 8183 en z8137, 8181 en z8134 | air |
| 8182 en z8134 | eau |
| 8183, 8184 en z8134 | terre |

Sol présent (lu). Ordre : tiroir, liaison au contrôleur 8189,68,8140, pot, sol, graine. Retour : tout casser, le tiroir garde son contenu. **Test** : 1 pot de feu 5 min (~14 essences) avant les autres.

**Mechanical Empowerer T1** (7×3×3, contrôleur `mm:mechanical_empowerer_controller`) :

| Pièce | Nb | Source |
|---|---|---|
| `dark_steel_block` | 28 | 252 lingots à l'**Alloyer 8182,68,8044** (fer + poudre de charbon + obsidienne) ; poudre de charbon au broyeur, patron à ajouter |
| `end_steel_block` | 2 | Alloyer : end stone + dark steel + obsidienne (18, donc 18 dark steel de plus) |
| `kubejs:fake_mob_masher` | 3 | 1 `mob_grinding_utils:saw` chacun : 2 épées de fer, 3 diamants, 2 spikes (3 épées + 1 `metal_iron_bolted`), bloc gemme de redstone, 1 plaque de fer |
| `technical_fan` | 4 | plates (pierre + redstone → 24) puis tailleur |
| `factory_blue_framed_circuit` | 6 | plate rouillée (pierre + fer → 24) puis tailleur |
| ports | 1 `small_item_port_input`, 1 `small_item_port_output`, 1 `normal_energy_port_input`, 2 `tiny_energy_port_input` | ~54 cobalt en tout avec le contrôleur (`recherches.md`), conduits conducteur et enderium |
| contrôleur | 1 | 2 `redstone_servo`, 2 `rf_coil`, 2 blocs de cobalt, 1 manasteel (stock ; sinon bassin, geste), bloc de diamatine renforcée (ligne existante), **bloc d'émeraldique renforcée** |

Émeraldique : bloc d'émeraude → reconstructeur (ajouter le filtre à la ligne des cristaux), puis **Empowerer 8184,68,8056** : ajouter aux storage bus `lime_dye`, `minecraft:grass`, pousse, slimeball (base : bloc émeraldique sur le bus central) et 1 patron au fournisseur 8186,68,8052 (bloquant, une recette à la fois). Sans herbe courte, cette pièce bloque : même question qu'au-dessus.

**Couches** (ordre haut/bas supposé ; si la structure ne se forme pas, échanger y68 et y70). Contrôleur face au nord. Sol y67 x8150-8159 z8076-8081.

| y | z8078 (avant) | z8079 | z8080 |
|---|---|---|---|
| 70 | ventilo 8152, circuits 8153-8155, ventilo 8156 | dark 8152, **ports d'énergie 8153-8155**, dark 8156 | comme z8078 |
| 69 | dark 8152, 8153, **contrôleur 8154**, dark 8155, 8156 | **port sortie 8157**, end steel 8156, mashers 8153-8155, end steel 8152, **port entrée 8151** | dark 8152-8156 |
| 68 | dark 8152-8156 | dark 8151-8157 | dark 8152-8156 |

- Câbles fluix y66, depuis le z8062 : prolonger le fluix du M3 : x8159-8170 en z8062, puis x8159 z8062-8081, z8081 x8150-8159, montées (x8150, z8079) et (x8158, z8079). Sol y67 au-dessus de tout le trajet.
- Fournisseur ME **8150,69,8079** (bloquant) contre le port d'entrée ; câble 8158,69,8079 avec bus d'import face ouest ; point de flux **8154,71,8079** (limite 100 000).
- Patrons : 4 × (40 essences + 1 fer → `kubejs:<feu|air|water|earth>_ingot`, ids `fire_ingot`, `air_ingot`, `water_ingot`, `earth_ingot`) dans le fournisseur ; `element_ingot` (les 4) en matrice. 400 000 FE par lingot, 14,4 M FE pour les 36.
- Pose : sol, câbles, y68, y69, y70, contrôleur (structure formée à l'écran), fournisseur, bus, flux. Retour : démonter de haut en bas.
- Arrêt : à la commande (rien ne tourne sans patron). Chunks non forcés : commander joueur près.
- **Contrôle sans geste** : **9 `kubejs:element_ingot`** au ME.

**Non vérifié (M2-M4)** : Clicker sur la goo ; annihilation qui respecte les blocs d'entrée ; emitter qui pilote un toggle bus voisin ; orientation des couches ; stocks (echo, shriekers, rotten flesh, herbe, manasteel, cobalt) ; fournisseur avancé de l'Alloyer (place libre et faces).

**M4b, état au 27/12 : terre et cobalt finis, pièces de l'Empowerer pas commencées.**
- Recettes lues : contrôleur = 2 `redstone_servo`, 2 `rf_coil`, bloc émeraldique renforcé, bloc diamatine renforcé, manasteel, 2 `cobalt_block`. `tiny_*_port` = 4 cobalt, 2 redstone, entonnoir, diamant (objet : coffre ; énergie : `conductive_conduit`) ; `small_item_port_*` = tiny du même type + 4 cobalt, coffre, entonnoir ; `normal_energy_port_input` = `small_energy_port_input` + enderium conduit. Donc 3 tiny d'énergie (1 sert de base). `technical_fan` = tailleur sur `technical_caution_framed_plates` ; `factory_blue_framed_circuit` = tailleur sur `factory_dotted_rusty_plate` ; `fake_mob_masher` = 1 `mob_grinding_utils:saw`.
- Environ 25 patrons à encoder et **8 patrons vierges au ME** : commencer par encoder `ae2:blank_pattern`.

## Décisions du joueur (27/12)

1. **Antimatière : oui.** SPS à sa place sur la maquette (quartier Nucléaire), productions augmentées en conséquence. Soleil des Solar Neutron Activators : entangloporteurs quantiques + mining dimension. Plan : `plans/antimatiere.md`.
2. **Black iron : l'automatiser**, aucun geste à la main. **Fait le 27/12** (`zones/chimie.md`, `zones/magie.md`) ; 106 lingots et 2 `advanced_table` au ME.
3. **Le T7 remplace le T6 dès que possible.** Garder le T6 en marche jusqu'à ce que le T7 soit prêt à poser.

## Lignes à ajouter à `recherches.md`

```
## Mineur T7 (lu le 27/12 ; `plans/mineur-t7.md`)
- Diamant blanc : mineur T6 Nether (`white_diamond_nether_ore`, filtre A) puis four. Lu.
- Shining : seule source = nucléosynthèse (thermo enrichi + antimatière) ; T7 ≈ 2 216 mB avec les 2 pastilles = 22 M mB de déchets (SPS 1 000 Po/mB). Décision joueur. Calculé.
- Éclipse : goo T4 sur bloc de netherite → 3-4 bruts → four. Crusher T2 écarté (8 cristaux de temps et 576 lingots par lot). Lu.
- Goo (lu jar) : posée morte ; 10 % de mort par conversion ; relance T4 = `sculk` (4 echo), T3 = perle ; Clicker T1 + bus. Une goo T4 fait fer, diamant et netherite (4 800 ticks, fer 2 400).
- element_ingot : essences ×40 + fer au Mechanical Empowerer ; pots élite 2,9/min, sol `inferium_farmland` ; dark/end steel à l'Alloyer. Lu.
- Énergie T7 : 6 000 × 1,8 par objet améthystine × 1,22 par vitesse × 0,75 par énergie caerium ; 8+2+2 = 554 000 FE/t, ~1 870/min. Calculé.
```

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- Fait et vérifié (M1, 27/12) : 5 patrons en matrice ; au ME 44 cadres, 8 + 2 modificateurs améthystine, 11 blocs, 25 vitres, 2 modificateurs d'énergie caerium, diamant blanc 1 → 3.
- Commande de contrôle, durée mesurée : les 7 commandes aboutissent sans geste, moins d'une minute.
- Écarts au plan : amélioration du fournisseur et patron du diamant déjà en place ; patron `caerium_speed_modifier` en plus ; 10 vierges pris dans le terminal d'encodage.
- Non vérifié : cuisson d'acier ou de verre non relancée (le diamant est passé par le four).
- **M3 fini (27/12)** : 2 `blockbreakert2` au ME sans geste ; arrêts fer (32) et celestigem (16) vus ; goo relancée seule (déduit : sculk du clicker 37 → 35, récolte continue). Détail : `zones/goo.md`.
- Écarts M3 : requester 3 en 8190,70,8093 (8183 hors ligne) ; gestes de pose : 1re récolte à la main, 1 ferricore cuit (la goo neuve était déjà vivante : le sculk cliqué s'est posé en bloc, retiré). Écho : 3 au ME.
- **M2 fini (27/12)** : `eclipsealloy_ingot` au ME 13 ; 4 commandés arrivés sans geste (deux fois) ; arrêt au brut 19, reprise à 15 ; écho refait par le tamis n° 2 (3 → 71). Détail : `zones/goo.md`, `zones/gravier.md`. Une fois, à la mise en service : 1 bloc posé et miné à la main, 1 brut au four, pour avoir les échantillons des filtres et du patron.
- **M4a fini (27/12)** : 7 pots et tiroirs, essences au ME sans geste (mesure et cas plein : `zones/ferme.md`). Écarts : graines d'eau et de terre déjà au ME (herbe non dépensée, 20) ; lave prise au ME (8 seaux, à la pose) ; patron `iron_block` ajouté. Pots et tiroirs faits à la table, seaux et cuissons à la main : **pots non automatisés**. Reste M4b (Empowerer).
- **M4b partiel (27/12)** : terre élémentaire montée au ME (16 → 70) ; cobalt seul (5 → 19, ~1/min, arrêt à 64 non vu) ; carte conforme (controleur, 61/61). Geste de pose : graines de terre faites à la table. Pièces de l'Empowerer non faites.
- **M4b fini (31/12)** : toutes les pièces de l'Empowerer au ME, contrôleur compris, chaque famille commandée sans geste (manasteel : pépites d'améthystine en matrice). Alloyer 8 vitesse + 4 énergie ; 8 vierges recommandés sans geste. Reste M4c : pose et lingots.
- **M4c fini (31/12)** : Empowerer posé et formé, 4 patrons + matrice ; contrôle : 9 `element_ingot` au ME sans geste (~38 s). Geste de mise en service : 4 recettes lancées à la main dans le port (sorties inexistantes). Couches conformes (pas d'échange y68/y70). 2 points « Chunk Loading ». Détail : `zones/empowerer.md`. Carte relue par le controleur : aucun écart. Marche de loin non jugée.
- **Préparation M7 (01/01) : pas finie.** Au ME : 44 cadres, 25 vitres, 8+2+2 modificateurs, 11 blocs améthystine, 9 element_ingot, 9 éclipse, 2 blockbreakert2, 3 diamants blancs, 3 `caerium_miner`, 45 verres, 5 blocs de dragonstone. Manquent : shining (M6) et le **crafter 7×7** : `elite_table` refusée par le linker (`zones/crafts.md`), donc pas de dry possible sur le mineur.
