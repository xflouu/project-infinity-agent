# Recherches faites

**Testé** en jeu, **Lu** dans les fichiers.
## Objets
| Objet | Voie retenue | État |
|---|---|---|
| Uranium | `zones/netherrack.md` : 2 tamis mécaniques ; 42 netherracks par bloc d'alliage | testé |
| Netherrack renouvelable | pots `nether_seeds` sur `prudentium_farmland`, 8 essences → 24 (~7/min/pot, mesuré) | en place |
| Redstone | tamis T2 : `exdeorum:dust` 75 % (aussi glowstone, poudre à canon), ~6,4/s | testé |
| Essences T7 | pots élite, `zones/ferme.md` ; lave à la pose : seau au curseur sur la lave du ME | testé |
| Slime | HNN slime ; 1 pain → 7 bio fuel, puis 1 boule d'argile + 10 bio → 1 slime à l'infuseur | testé |
| Argile | `zones/ferme.md`, ~35/min | testé |
| Glace compactée | eau 8185,68,8208 → neige ; tonneau + boule → glace ; marguerite 8186,68,8209 → compactée → bleue | testé / lu |
| Cobalt | netherrack + lave au crusher → broyée → tamis T2 ; minerai broyé à la manufacture (2 poudres) | testé |
| Netherite | blackstone → crusher (2 broyées) → tamis T2 : 56 broyées = 30 débris antiques | testé |
| Netherite ×3 | débris → broyage 8210 → 3 scraps sales → enrichissement ; 4 scraps + 4 or → 1 lingot | testé |
| Azure silver | end stone au marteau (1 → 2 broyées) → tamis T2 : 104 broyées = 36 morceaux = 9 lingots | testé |
| Draconium | même tamisage : 106 broyées = 16 poudres environ, cuites au four en netherite | testé |
| Poudre de flux | crusher T1 : 4 redstones + 1 obsidienne → 4 ; invar, constantan : matrice (fire charge) | testé |
| Restonia, diamatine, void | blocs redstone / diamant / charbon au reconstructeur, ligne AE2 (`zones/chimie.md`). Mode « Deactivation » à la torche ; aucune redstone collée à lui | testé |
| Diamatine renforcée | empowerer par sous-réseau AE2 (`zones/chimie.md`) : bloc de diamatine + teinture bleu clair, 2 boules, 1 bloc d'argile → 9 | en service |
| Teinture bleu clair | lapis seul à la grille = pépites : lapis à l'enrichissement → 2 bleu, puis bleu + blanc à la matrice → 2 | en service |
| Sécurité compresseur | `security_upgrade` : 4 lapis, 4 obsidiennes, 1 `safety_tube_module` | testé |
| Processeur d'énergie | bloc de redstone + poudres de fluix et de ciel dans l'eau, puis chargeur et presse | testé |
| Enderium | Alloyer 8182,68,8044 : 1 **diamant** + 3 plomb + 2 perles → 2 (recette remplacée dans `kubejs/data` : la lire là, pas dans le jar). Patron posé | testé |
| Eau sans pompe | Water Condenser T1 625 mB/t (`zones/gravier.md`), T2 62 500 | testé / lu |
| Black iron, T7 | `zones/magie.md`, `plans/mineur-t7.md`. Table 3×3 → 48. Diamant blanc : minerai du T6 au four ; pièces améthystine en matrice | testé / lu |
| LP | Virtual Sacrificer (dragon 180 LP) ; 1 `compressium:stone_1` → `compressed_slate`, 9 000 LP. **Pause d'autel par bus : progression perdue**. 32 LP/s (`zones/magie.md`) | testé |
| HDPE, draconium | chaîne Mekanism (`zones/chimie.md`) ; poudre = tamis end stone broyée (10 %) → fonderie 8205,68,8045 | testé / lu |
| End stone | 2 grès + 1 perle + 1 `end_prediction` → 8 (HNN), ou tonneau : lave + glowstone → 1 | lu |
| Dragon breath, œufs | HNN dragon : 16 souffles ou 1 œuf par prédiction ; poules : ~1 poussin / 8 œufs | testé |
| Nether star | HNN wither : 1 par prédiction, 17,75 % à 42 données ; simulable à 6 données (6 withers) | testé |
| `rune_air`, cristal End | HNN poule et enderman, en service (`zones/mobs.md`) | testé |
| Endermen à la demande | `gateways:basic/enderman` (4 améthystes, 4 perles, 1 œil), sol de briques : 3 par 40 s ; désassembleur ; 60 blocs pour arrêter | testé |
| Ficelle | broyeur 8210 : 1 laine blanche → 4 (patron) ; tapis : 2 laines → 3 (patron déjà en matrice) | testé |
| Perles d'ender | tamis n° 2, end stone broyée (requester 2), arrêt 1 024 | testé |
| Sodium | tour d’évaporation → séparateur (`zones/chimie.md`) ; surchauffé : fission, 5 mB → ≥ 51 838 | testé |
| Radiance | `zones/chimie.md`. Infusion : poudre = 10 mB, **enrichie = 80 mB** | testé |
| Patron avec un gaz | remplir un réservoir au terminal, clic droit sur la case fantôme, **le vider** ; clic milieu = quantité en B | testé |
| Sortie de patron pas encore existante | sortie factice (épée), commander, l'objet arrive, Crafting Status → Cancel, remettre la vraie (le « + » JEI est injouable par l’outil) | testé |
| Entangloporteur à l'écran | fréquence 243,23, champ 215,118, `text`, touche 257 ; faces 112,19, gaz 122,86, effacer 278,117, éjection 278,28 | testé |
| Faces Mekanism | bouton 539,289 ; haut 641,342, gauche 618,365, avant 641,365, droite 664,365, arrière 618,388, bas 641,388 ; onglets y 328/356/384 | testé |
| Lave dans un réservoir | `basic_fluid_tank` 8204,68,8108, seau creuset → réservoir (~12 000 mB/min), casser (garde tout), reposer accroupi | testé |
| Verrues | 1 `nether_prediction` + 1 champignon rouge → 4 | testé |
| `crystal_nitro` | orbe 8210,69,8183 (clic droit, un objet à la fois) : 1 nether star + 2 blocs de redstone + 1 bloc de cristal ardent → 16, sortie dans l'entonnoir. Cristal : 4 `blaze_block` à l'orbe → 4 | testé |
| Ferricore, celestigem | ferme de goo T4 (`zones/goo.md`) : ~2 min / 4 min par bloc, 3-4 par bloc ; clicker nord + bus `sculk` | testé |
| Manasteel | matrice : 9 `amethystine_block` → pépite, 9 pépites → lingot (729 améthystine) | testé |
| Bronze, poudres d'étain et de fluorite | infuseur 8178,68,8044 (3 cuivre → 4) ; broyeur 8210 : fournisseur 8210,69,8045 (dessus, face « entrée ») et 8211 | testé |
| Obsidienne raffinée | compresseur à l'osmium 8180,68,8044 | testé |

## Pièces (testé)

- Cobalt automatique : tamis uranium + émetteur lingot < 64 + requester (`zones/netherrack.md`), ~1/min.
- Conduits : `conductive` = 6 `conduit_binder` + 3 fer → 8 ; `enderium` = 6 binder + 3 enderium → 8 ; binder = composite (gravier, argile, sable) au four. Patrons en place (01/01) : binder, enderium, ports jusqu'à `normal`.
- Objet jamais fabriqué : encoder en chaîne (commander la sortie du précédent). Eau en fluide : clic droit au seau.
- Ports `mm` : 4 cobalt + 2 redstone + port précédent + entonnoir + conduit (conductive pour small, enderium pour normal) ; port d'objets : coffre à la place du conduit.
- Cobalt : netherrack au marteau ; tamis T3 : 96 broyées → 48 morceaux ; 4 = `common_ore_library:cobalt_ore` → manufacture 8176 ou four.
- Carte de vitesse : 2 diamants + 3 fers + 1 redstone + 1 processeur de calcul → 2 cartes avancées ; + 1 fluix.

## Énergie

- Void azurine : 130 584 FE/t.

## Infinity 1 (lu 01/01)
- Supremium : cristaux `matc`, 512 inferium ; tamis sable 15 %, end stone 40 % (+ shards), netherrack 45 % (`plans/supremium.md`). Essenceforge écarté (ether gas).
- Plastique PNC : graine, sucre, champignon → biodiesel + charbon de bois → 1 plaque. Neutronium : platine dans un réacteur NuclearCraft. Ignitium : combats puis graine tier 5. Awakened core : 1 `dragon_heart` = 9.

## Mineur T6
- Améthystine (lu) : Nether, mineur T6+, poids 4 sur ~113 = ~1 cycle sur 30.
- Conso mineur : base × facteur de chaque modificateur, dans `config/void-miners.json5`. T6 : 5 500 × 1,75 par modificateur d'objets (×2 objets) × 0,75 par modificateur d'énergie.

## Botania
- Endoflame : 2 pétales bruns, 1 rouge, 1 gris clair, graine. Mana : diamant 10 000, perle 6 000, manasteel 3 000, bloc de diamant 90 000, poudre 500. Testé (diamant, perle) / lu.
- `range_down_augment` (pas « upgrade »). Testé.

- Mana : endoflame 30/s, 1 charbon = 1 200 (`zones/magie.md`). Lentille de puissance : `lens_normal` (4 manasteel + verre) + `rune_fire`, +35 % (01/01). Serre : palier crimson ; fleurs à runes : `rune_air` manque.

## Tables
`packagedexcrafting` ; crafter 5×5 monté (`zones/crafts.md`), ne lit pas `avaritia:crafting_table_recipe`. 7×7 : `elite_crafter` (`elite_table` d'abord).
- Dragonstone : portail d'Alfheim seulement.
- Fleurs Botania : `zones/ferme.md` ; pétales : 1 fleur → 2 (matrice).
- Apothicaire et pâquerette mécaniques, élémentium au portail : `zones/magie.md`. Testé.
- La pâquerette donne `livingwood_log` (`livingwood` = 4 bûches → 3).

## Patrons (testé)
- `cobblefordays` : « substitution des fluides » → eau et lave du ME. Testé.
- Façade AE2 : 4 `cable_anchor` + bloc → 4. Commande : requester ou terminal, pas `pi_ae_craft`.
- Tailleur de pierre : lire `out` dans le NBT du patron.

- Machine Mekanism + fournisseur collé à la face avant : face « entrée/sortie » (2 clics depuis « entrée ») + éjection ; **autres sorties sur « rien »** (sinon fuite vers la voisine).
- Fournisseur avancé : encoder le patron, puis `adv_pattern_encoder` en main, une face par entrée.

## Combustible fissile (27/12 ; `zones/chimie.md`)
- Centrifugeuse : redstone par le bloc bas seulement ; pièce AE2 sur une face cachée par un câble : accroupi, viser un coin de la face du bloc.
- Réservoir chimique : remplir au terminal (objet en main, clic gauche sur le gaz) ; vider (clic droit sur une ligne vide) ; l'émetteur compte en seaux (B).
- Verrou AE2 : libéré au retour de la quantité **entière**. Commander un gaz : clic milieu.
- Verrou AE2 « retour du résultat » : pas levé par un bus d'import (01/01).
- Mana : poudre = poudre à canon ; objet sur un bassin perdu en 5 min.
- **Radiation active** (01/01) : ni QE ni réservoir pour les déchets.
- Pastilles Po/Pu (01/01) : chambre = 1 poudre fluorite + 1 000 mB eau + 1 000 mB gaz → 1 pastille + 1 000 mB combustible usé ; tonneau radioactif alimenté par le dessus.

## SPS (`plans/sps.md`)
- Débit Po (mesuré 01/01) : pastilles / 5 min = burn (mB/t) × 0,6 ; le burn suit la demande électrique. SNA 2 inutile tant que le burn < débit du SNA 1.
| Thermonucléaire | patrons en place (fournisseurs 8180-8183,z8052) ; `compressed_enriched_thermonuclear` au ME sans geste | testé 01/01 |
- `elite_table` / 7×7 : linker en échec (cause non trouvée) ; **PackagedAuto** encodeur + packager + unpackager contre le crafter, sans linker : ~20 s par craft (testé 01/01, `zones/crafts.md`). Pas de table automatique dans le pack.
- Supremium (01/01) : sable + cristaux `matc` (substitution), 8 en ~5 min.
