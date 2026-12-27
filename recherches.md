# Recherches déjà faites dans le pack

Voie, débit.
**Testé** = en jeu. **Lu** = fichiers.

## Objets

| Objet | Voie retenue | État |
|---|---|---|
| Uranium | `zones/netherrack.md` : 2 tamis mécaniques ; 42 netherracks par bloc d'alliage | testé |
| Redstone | tamis T2 : `exdeorum:dust` 75 % (aussi glowstone, poudre à canon), ~6,4/s | testé |
| Slime | HNN slime ; à la main : 1 pain → 7 bio fuel, puis 1 boule d'argile + 10 bio → 1 slime à l'infuseur | testé |
| Laine | HNN mouton | testé |
| Argile | 2 `water_essence` + 2 `dirt_essence` → 24 boules (matrice), 2 pots élite (`zones/ferme.md`), ~35/min. Écartés : tonneau (eau), Cyclic (retiré), ifeu, Mekanism | testé |
| Glace compactée | seau d'eau en 8185,68,8208 → neige ; tonneau d'eau + boule de neige → glace (testé) ; marguerite 8186,68,8209 → compactée → **bleue** | testé / lu |
| Cobalt | netherrack + lave au crusher → broyée → tamis T2 ; minerai broyé à la manufacture (2 poudres) | testé |
| Netherite | blackstone → crusher (2 broyées) → tamis T2 : 56 broyées = 30 débris antiques | testé |
| Netherite ×3 | débris → factory de broyage 8210,68,8045 → 3 `dirty_netherite_scrap` → enrichissement → 3 scraps ; 4 scraps + 4 or → 1 lingot | testé |
| Azure silver | end stone au marteau (1 → 2 broyées) → tamis T2 : 104 broyées = 36 morceaux = 9 lingots | testé |
| Draconium | même tamisage : 106 broyées = 16 poudres environ, cuites au four en netherite | testé |
| Poudre de flux | patron au crusher T1 (4 redstones + 1 obsidienne → 4), autocraft | testé |
| Restonia, diamatine, void | blocs redstone / diamant / charbon au reconstructeur, ligne AE2 (`zones/chimie.md`). Mode « Deactivation » à la torche ; aucune redstone collée à lui | testé |
| Diamatine renforcée | empowerer par sous-réseau AE2 (`zones/chimie.md`) : bloc de diamatine + teinture bleu clair, 2 boules, 1 bloc d'argile → 9 | en service |
| Teinture bleu clair | lapis seul à la grille = pépites : lapis à l'enrichissement → 2 bleu, puis bleu + blanc à la matrice → 2 | en service |
| Sky stone | sky dust au four ordinaire, pas au haut fourneau | testé |
| Sécurité compresseur | `security_upgrade` : 4 lapis, 4 obsidiennes, 1 `safety_tube_module` | testé |
| Processeur d'énergie | bloc de redstone + poudres de fluix et de ciel dans l'eau, puis chargeur et presse | testé |
| Enderium | Alloyer 8182,68,8044 : 1 poudre de diamant + 3 plomb + 2 perles d'ender → 2 `thermal:enderium_ingot`. | lu |
| Membranes | HNN phantom, fabricateur simple 8/prédiction, ~31/min (`zones/mobs.md`). Écartés : Loot Fabrication Plant, antimatière | testé |
| Tenue antiradiation | Mekanism `hazmat_*` : 24 `thermal:lead_ingot` + 3 teintures orange + 1 noire, patrons en matrice | testé |
| Eau sans pompe | Water Condenser T1 625 mB/t, T2 62 500 (bloc central supremium) | lu |
| Black iron, T7 | `plans/black-iron.md`, `plans/mineur-t7.md` | lu |
| Étain, plomb | au ME en `thermal:tin_ingot` et `thermal:lead_ingot`, pas en version Mekanism | lu au ME |
| End stone | 2 grès + 1 perle + 1 `end_prediction` → 8 (HNN), ou tonneau : lave + glowstone → 1 | lu |
| Invar, constantan | à la matrice, avec fire charge | testé |
| Glace bleue | marguerite pure à côté d'une glace, ~1 min (`zones/blackstone.md`) | testé |
| Pierre | générateur `cobblefordays` T5 : ~20/s (bus d'import à 4 vitesse). Aussi au crusher T2 (`mm:cobblestone_recipe22`) : 32 000 eau + 32 000 lave + 3,2 M FE → 1 024, la lave limite | mesuré / lu |
| Lingot de flux | 1 or + 5 redstones + 1 boule de feu | testé |
| End crystals, perles | HNN enderman (modèle au ME, sans chambre) | testé |
| Dragon breath, œufs | HNN dragon : 16 souffles ou 1 œuf par prédiction | testé |
| Crânes de wither | HNN wither squelette : 3 par prédiction | testé |
| Nether star | HNN wither : 1 par prédiction, 15 s par simulation, 17,75 % de réussite à 42 données. Modèle simulable à 6 données (6 withers tués) | testé |

| Alliage thermonucléaire (`zones/chimie.md`) | usine montée et testée. A : bloc de netherite + lave + sodium surchauffé → molten ; B : radiance compressée ; usine d'infusion, 1 080 mB par bloc. Écarté : lingot | testé / lu |
| Sodium surchauffé | fission : 5 mB → ≥ 51 838 mB, puis la chaleur restante chauffe sans combustible (~5 J/mB). Autre source : fusion `bfr` (polonium). Transport : entangloporteurs → interface ME (testé) | testé / lu |
| Sodium | tour d'évaporation 4×4×4 (1 solaire avancé, coin haut) → saumure 8,8 mB/t de jour → séparateur, ~0,9 mB/t de sodium. Solaire avancé sans patron | testé |

| Radiance | usine en place (`zones/chimie.md`). Infusion : poudre = 10 mB, **enrichie = 80 mB** | testé |
| Poudre de soufre (acide) | broyer `thermal:sulfur` → `thermal:sulfur_dust`, factory 8210,68,8045 | testé |
| Patron avec un gaz | remplir un réservoir au terminal d'encodage (`pi_ui` sur la ligne), clic droit sur la case fantôme, **le vider aussitôt** (clic droit sur une ligne vide) ; clic milieu = quantité en seaux | testé |
| Sortie de patron qui n'existe pas encore | sortie factice (épée), commander, l'objet réel arrive, Crafting Status → Cancel, remettre la vraie sortie (les ingrédients restent en case de l'encodeur) | testé |
| Entangloporteur à l'écran | fréquence : Private 243,23, champ 215,118, `text`, touche 257 ; faces : bouton 112,19, onglet gaz 122,86, « effacer » 278,117, éjection 278,28 ; l'icône du voisin montre quelle face | testé |
| Faces Mekanism à l'écran | bouton 539,289 ; haut 641,342, gauche 618,365, avant 641,365, droite 664,365, arrière 618,388, bas 641,388 ; onglets y 328/356/384. Cycle entrée→sortie→E/S→énergie→(extra)→rien | testé |

| Lave dans un réservoir | poser le `basic_fluid_tank` en 8204,68,8108, seau : creuset 8205/8207,69,8108 → clic sur le réservoir (~12 000 mB/min), casser (garde le contenu), reposer accroupi ; éjection : configurateur accroupi | testé |

| Celestigem | goo T3 nourrie d'une perle d'ender, contre un bloc de diamant : minerai en ~4 min, pioche → 3-4 gemmes. Verrues : 1 `nether_prediction` + 1 champignon rouge → 4 | testé |
| `crystal_nitro` | orbe 8210,69,8183 (clic droit, un objet à la fois) : 1 nether star + 2 blocs de redstone + 1 bloc de cristal ardent → 16, sortie dans l'entonnoir. Cristal : 4 `blaze_block` à l'orbe → 4 | testé |
| Manasteel | jeter 1 fer dans le bassin 8181,68,8206 | testé |

## Pièces (testé)

- Ports `mm` : 4 cobalt + 2 redstone + port précédent + entonnoir + conduit (conductive pour small, enderium pour normal) ; port d'objets : coffre à la place du conduit.
- Cobalt : netherrack au marteau en diamant (~1,3 broyée) → tamis T2 (~0,3 morceau) → 4 morceaux = `common_ore_library:cobalt_ore` (patron au ME) → manufacture 8176 (2 poudres) → four.  **Au tamis T3** : 16 broyées par cycle, 151 broyées → 49 morceaux (~5 min, marteau en ultimine).
- Netherrack broyée : crusher T2 (16 → 32). 96 au tamis T3 → 48 morceaux de cobalt ; `cobalt_ore` au four → lingot.
- Cartes de vitesse : 2 diamants + 3 fers + 1 redstone + 1 processeur de calcul → 2 cartes avancées ; + 1 fluix → carte de vitesse (testé).
- Enderium sans Alloyer : 3 poudres de plomb + 1 de diamant + 2 perles à l'établi → 2, au four.

## Assembler Matrix : pièces (lu le 26/12)

- « bifrost_perm » = tout verre (`forge:glass`). Verre de quartz = 5 poussières de certus + 4 verres → 4.
- Boules lumineuses : 8 matter balls + teinture → 8, + glowstone. Matter ball : condenseur AE2 (256 objets = 1), nourri de pierre.
- Teintures rouge/violet/bleu au reconstructeur (`lens_of_color`) : un tir mange toute la pile.

## Chaîne de la table avancée (`advanced_table`)

Seulement en **chambre de pression** (`add_pressure_chamber.js:170`) : 8 `basic_component`, 4 `advanced_component`, 2 `basic_catalyst`, 1 `advanced_catalyst`, 2 `black_iron_slate`, 4 doubles tables compressées, 1 bloc d'ender ingot, 1 bloc de flux.

- **Au ME** : les 4 doubles tables, les 2 blocs, 24 luminessence.
- **Black iron**, 55 lingots nécessaires (calculé : 26 plaques à 2 lingots + 3 catalyseurs), donc 2 crafts et 2 nether stars. Retenu, table 3×3 (`kubejs_materials.js:410`) : 4 `compressed_slate` + 4 HDPE + 1 `wyvern_core` → 48. `wyvern_core` : 1 nether star, 4 `draconium_core`, 4 lingots de draconium.

## Énergie (lu et calculé le 26/12)

- **Retenu : panneau Void azurine**, 130 584 FE/t : 48 cadres, 8 modificateurs d'efficacité (×2), 37 vitres ; ~244 azurine, ~1 600 redstone. Structures : `voidminers/patterns/solar` (jar).

## Mineur T6

- Monté le 26/12 : 634 989 FE/t, 500 ticks, ×512. Contrôleur à la table avancée 8189,68,7950 (case 0 = résultat, grille 1-25). `azurine_miner` à la grille : verre ×5, `verdium_miner` au centre, 2 `azurine_block`, `block_alloy_atomic`.
- Améthystine (lu) : Nether, mineur T6+, poids 4 sur ~113 = ~1 cycle sur 30.
- Consommation d'un mineur (vérifiée sur le T5) : base × facteur de chaque modificateur, dans `config/void-miners.json5`. T6 : 5 500 × 1,75 par modificateur d'objets (×2 objets) × 0,75 par modificateur d'énergie.

## Grandes tables, mineur T6, netherrack (26/12, lu ; `plans/mineur-t6.md`)

- Table 5×5/7×7 : `packagedexcrafting` crafter (avancé 5×5 = 17 black iron + 1 table avancée ; elite 7×7) + `aeallpattern` linker/binder (bêta), repli `packaging_provider`. 
- **Monté** (5×5). Il ne lit pas `avaritia:crafting_table_recipe` (blaze cube). 

## Patrons (testé)

- Machine Mekanism + fournisseur collé à la face avant : face « entrée/sortie » (2 clics depuis « entrée ») + éjection ; **autres sorties sur « rien »** (sinon fuite vers la voisine).
- Fournisseur avancé : encoder le patron, puis `adv_pattern_encoder` en main, une face par entrée.
- Encodeur AE2 : attendre ~8 ticks après la flèche, sinon le patron est écrasé.
- HDPE monté (testé, ~280/h) : pain → bio fuel → substrat → granulé → plaque. Poudres fer/or/osmium : patrons au broyeur 8211 (l'export vers la fonderie les reprend hors commande).
