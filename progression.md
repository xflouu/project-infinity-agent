# Progression jusqu'à la fin du pack

Long terme, lu par la chef pour choisir la suite. Une session d'étape n'en a pas besoin. Repris du plan ; l'avancée actuelle est dans `ETAT.md`.

## Le but, en un chiffre

Le pack est fini quand tu crafts la **Creative ME Item Cell**. Elle demande directement **44 Infinity 12**, 8 Creative Bins et une trentaine d'autres objets, créatifs pour la plupart.

| Pour 1 Infinity 12 | Quantité |
|---|---|
| Infinity 11, 10 | 3 de chaque |
| Infinity 9, 8 | 9 de chaque |
| Infinity 7 | 27 |
| Infinity 6 | 81 |
| Infinity 5 | 243 |
| Infinity 4 | ~691 |
| Infinity 3 | ~2 074 |
| Infinity 2 | ~6 221 |
| **Infinity 1** | **~18 660** |

Les 44 de la cellule coûtent donc environ **821 000 Infinity 1**, et les bins en demandent encore beaucoup plus. Rien ne se fait à la main : on construit des débits.

## Paliers dans l'ordre de progression

On passe à l'étape suivante quand toute la ligne est faite. Débits et matériaux viennent du pack ; l'énergie visée et la colonne AE2 sont mes propositions.

| Étape | Void Miner | Minerais et pierre | Énergie visée | AE2 | Autres productions |
|---|---|---|---|---|---|
| **1. Maintenant** | 8 × T1 (aurantium) | Tamis T1, Crusher T1, Fire Attuned T1, Water Condenser T1 | 50 000 FE/t : sp_6 déplacés en mining dimension | CPU 64k, assembleurs, ME Requester | Bois, blé, consommables |
| **2. Citrinetine** | T2 | **Tamis T2** (8 gravier/s) | 100 000 : sp_7 | 2e CPU, co-processeurs | HNN de base |
| **3. Verdium, azurine** | T3, puis T4 | **Crusher T2** : bloc d'azurine + usines Mekanism *Absolute* | 250 000 à 500 000 : sp_8, Wyvern | Stockage de craft 256k | Petit champ inferium, wither, Essenceforge T1 |
| **4. Caerium, amethystine** | T5, puis T6 | **Tamis T3** (80 gravier/s) | 1 à 3 M : Wyvern, Draconic, Void T6 | Stockage de craft 1M, MEGA Cells | Essenceforge T2, HNN en nombre |
| **5. Infinity 1 à 4** | T7 | Maintenir, doubler les goulots | 5 M et plus : Draconic, Void T7 | PackagedAuto | Les 9 chaînes de lingots, puis Empowerer T2 (blocs d'Infinity 4) |
| **6. Infinity 5 à 12** | T8 | **Tamis T4** et **Crusher T3** : crimson dragonstone + usines *Infinite* ; Fire Attuned T2 (neutron) | 30 M et plus : Void T8 | Plusieurs gros CPU | Prediction Chamber et Loot Plant T1 (bloc de crimson dragonstone), Essenceforge T3, puis T4 (blocs d'Infinity 8) |
| **7. Créatif** | T9 | Creative Bins | Void T9, puis créative | Creative ME Item Cell | Neutron Collectors, Ultimate Infinity Seeds |

**Faits au 26/12/2026** : deux Tamis T3 (~80/s chacun), Crusher T2 (160/s), pierre 60/s, Fire Attuned T1 (mesurés). Mineur T6 en marche.

### Le crusher suit toujours le tamis

| Crusher | Gravier/s | FE/t (gravier) | Pierre/s | FE/t (pierre) | Tamis nourri |
|---|---|---|---|---|---|
| T1 | 20 | 1 250 | 640 | 12 500 | T2 (8/s) |
| T2 | 160 | 40 000 | 5 120 | 800 000 | T3 (80/s) |
| T3 | 2 560 | 640 000 | 122 880 | 12,8 M | T4 (1 280/s) |

La pierre est un débit brut : en boucle, une partie repart en lave.

### Panneaux solaires Void

| Palier | FE/t de base | FE/t avec les modificateurs du livre de quêtes |
|---|---|---|
| T1 | 512 | |
| T2 | 2 048 | 2 344 |
| T3 | 8 192 | 11 145 |
| T4 | 32 768 | 54 955 |
| T5 | 65 536 | 151 030 |
| T6 | 262 144 | 889 865 |
| T7 | 524 288 | 2 525 969 |
| T8 | 8 388 608 | 68,3 à 78,5 M |

**À trancher à l'étape 4** : un Void T6 modifié (~890 000) dépasse un Draconic amélioré (~524 000). Comparer leurs coûts complets.

**Encore inconnu** : production et consommation des mineurs T7 et T9, origine et coût du crimson dragonstone.

### Pierre infinie
Deux recettes du pack se bouclent :

- Fire Attuned T1 : 128 pierres → 32 000 mB de lave (8 ticks)
- Auto Crusher T1 : 16 000 mB d'eau + 16 000 mB de lave → 256 pierres (8 ticks)

**64 pierres investies en rendent 256.** À plein régime, un crusher donne 640 pierres/s pour 12 500 FE/t. Il lui faut alors 2 000 mB/t d'eau. Un Water Condenser T1 n'en donne que 625, soit environ 200 pierres/s, ce qui suffit largement au début.

À construire : **2 Auto Crushers T1** (un pour la pierre, un pour gravier / sable / poussière), 1 Fire Attuned T1, 1 Water Condenser T1. Chaque crusher demande les usines Mekanism *Ultimate* Crushing, Purifying et Enriching, plus une seconde Ultimate Crushing pour le contrôleur.

**État au 24/12/2026 : bloquée.** Matériaux lus dans les scripts :

- Contrôleur du Fire Attuned T1 : `justdirethings:celestigem` (bloc de diamant + goo T3 ; la goo T3 demande 2 dragon breath, 4 perles d'ender, 2 end stone) et `powah:crystal_nitro` (1 nether star, 2 blocs de redstone, 1 bloc de cristal ardent, 20 M FE → 16).
- Water Condenser T1 : réservoirs `mob_grinding_utils:tank`, blocs de cristal de diamatine enrichie, circuits bleus encadrés, `simple_black_hole_tank`. Aucun supremium.
- Le crusher n°2 et le Water Condenser ne servent à rien avant le Fire Attuned : non construits.


### Void Miners

| Mineur | Production | FE/t |
|---|---|---|
| T1 | 1 / 1000 ticks | 3 000 |
| T2 | 2 / 900 (~2,7 objets/min avec 2 modificateurs, calculé) | 8 408 avec 2 modificateurs (vu) |
| T3 | 8 à 10 / 800 | ~26 à 30 000 |
| T4 | 34 à 47 / 700 | ~91 à 109 000 |
| T5 | 169 à 256 / 600 | ~349 à 440 000 |
| T6 | 1 024 à 1 149 / 500 | ~1,5 à 1,6 M |
| T8 | 1 100 à 2 288 / 43 à 24 | 7 à 15,7 M |

## Phase 3 : les ressources par culture

L'**Essenceforge** remplace les champs : la graine n'est pas consommée.

| Palier | Essences par graine | Durée | Graines acceptées |
|---|---|---|---|
| T1 | 64 | 20 s | tier 4 maximum |
| T2 | 256 | 10 s | tier 5 maximum |
| T3 | 512 | 5 s | tier 5, plus tier 6 avec crux |
| T4 | des tiers entiers à la fois | | |

Il consomme de l'**ether gas** : 32 nether stars + 8 piglich hearts → 2 000 mB, soit 20 cycles T1. Il faut donc une source de wither avant.

1. Petit champ d'inferium automatisé pour monter les tiers et fabriquer les graines.
2. Wither et piglich automatisés (phase 4).
3. Essenceforge T1, puis T2.

**Ordre des graines** : inferium, puis ce que le tamis ne donne pas (nether, plastique, silicium), puis tes goulots, enfin nether star, draconium et tier 6.

## Phase 4 : les mobs

- **Hostile Neural Networks en base** : pas de salle, pas de lag, tout passe par AE2. Priorité : wither, blaze, enderman, wither skeleton, puis boss.
- À l'étape 6 : Prediction Chamber T1 (1 024 prédictions / 5 s) et Loot Fabrication Plant T1. Chacune demande un bloc de crimson dragonstone.
- **Woot** pour les mobs sans modèle HNN.
- Blizz, Blitz et Basalz sont **obligatoires pour l'Infinity 2** : entraîne ou capture-les tôt.

## Phase 5 : les chaînes à ouvrir pour l'Infinity 1

L'Infinity 1 réunit 9 lingots de 9 mods. Chaque ligne est une usine à brancher sur AE2.

| Ingrédient | Usine |
|---|---|
| Terrasteel | Botania via Botanical Machinery |
| Black iron | Extended Crafting |
| Neutronium | NuclearCraft : irradiateur, à partir de platine |
| Awakened core | Draconic, puis Advanced Awakening Altar |
| End steel | EnderIO |
| Supremium | Mystical Agriculture |
| Eclipse alloy | Just Dire Things, bulk à l'Auto Crusher |
| Ignitium | boss Ignis (Cataclysm) |
| Plastique | 9 essences de plastique |

Fais-en **1**, puis **64**, puis vise un débit continu. L'ingrédient le plus lent fixe le débit.

## Phase 6 : la chaîne Infinity

| Étape | Recette | Machine |
|---|---|---|
| 1 → 2 | 3 variantes (basalz, blizz, blitz fondus) + bloc de diamond lattice | Fluid Infuser NuclearCraft |
| 2 → 3 | 3 + 1 bloc de nitro | Échange elfique (Botanical Machinery) |
| 3 → 4 | 3 + fiery, 2 awakened supremium, blood ingot | Fusion, puis **Awakening Altar** |
| 4 → 5 | 3 + capaciteur octadique. **Lot de 45 : 128 au lieu de 135** | Pressure Chamber |
| 5 → 6 | 3 + unobtainium + singularités lapis et redstone | Slice'N'Splice, hache et cisailles incassables |
| 6 → 7 | 3 → 1 | Laser d'assemblage PneumaticCraft |
| 7 → 8 | 3 + fragment de chaos moyen | Craft simple |
| 8 → 9 | 1 bloc d'Infinity 8 au centre d'une structure 5×5×5 | Entropy Cradle + recherche |
| 9 → 10 | 3 + neutron + **lingot Infinity** + element, 2,1 milliards FE | Energizing Orb |
| 10 → 11 | Goo T2, T3, T4 dans les 3 dimensions, puis Auto Sieve | Block swappers |
| 11 → 12 | 3 + drops de boss, 16 endest pearls, 2 singularités ultimes | Table Ultimate |

Trois pièges à anticiper :

- **La recherche Infinity 9 est peut-être très longue** : le script indique une durée de 41 472 000. En ticks, cela ferait 24 jours. Vérifie en jeu l'effet de la puissance de calcul, et prépare tôt ses 8 stacks de matériaux.
- **Chaque Infinity 9 consomme 18 Empowered Super Blocks**, soit 162 par Infinity 12. Automatise le Mechanical Empowerer bien avant.
- **81 singularités** entrent dans l'ultime, souvent à 25 000 lingots pièce. Le Multi Compressor accélère, mais contient un Quantum Compressor qui coûte 4 Infinity 5.

Pour les tables géantes : **PackagedAuto** (Packager, Unpackager, Package Crafter), conçu pour AE2.

## Phase 7 : le end game créatif

1. **Infinity Catalyst → Infinity Ingot** (4 catalyseurs, 12 ultimate ingots, 10 neutrons).
2. **Neutron Collectors** en nombre, dès que tu peux payer le premier.
3. **Ultimate Infinity Seeds** : son essence donne singularité ultime, ultimate gem, bloc de neutronium et crimson dragonstone. Elle ne remplace pas la chaîne Infinity 1 à 12.
4. **Premières Creative Bins réinvesties dans leurs propres ingrédients**, comme le conseille l'auteur. Ce qu'on y met est définitif.
5. Énergie créative, puis les autres objets créatifs.
6. **Creative ME Item Cell.** Fini.

---

## Sources

- Fichiers de l'instance : `kubejs/server_scripts`, livre de quêtes, `voidminers-1.20.1-1.9.26.3.jar`
- [Guide officiel AE2 1.20.1 : autocraft](https://guide.appliedenergistics.org/1.20.1/ae2-mechanics/autocrafting/)
- [ForgeBase : Project Infinity 0.1](https://forgebase.johnhalls.com/projectinfinity)
- [ForgeBase : Mystical Agriculture dans ce pack](https://forgebase.johnhalls.com/projectinfinity/mods/mystical-agriculture)
- [Mekanism : traitement x2 à x5](https://jangro.com/2024/12/22/mastering-mekanism-ore-processing-from-2x-3x-4x-to-5x)
- [Changelog du pack (0.0.50.0)](https://www.curseforge.com/minecraft/modpacks/project-infinity-0-1/files/8260143)
