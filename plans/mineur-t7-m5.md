# Lot : mineur T7, morceau M5a (ingrédients du crafter 7×7)

Écrit par la session d'étude le 31/12/2026. Quartier : Crafts géants (module 0, lot sud) et Cœur AE2 (matrice). Fiches à lire : `zones/coeur-ae2.md`, `zones/crafts.md`. Lu : `pi_recipes`, KubeJS, stocks au ME ; **rien testé en jeu**.

## Le M5 est découpé : le bloc de dragonstone n'a aucune source en place

`elite_table` (dans `elite_crafter`) demande 1 `botania:dragonstone_block`. Sa **seule** voie automatique est le portail d'Alfheim (mana). La base ne produit pas de mana.

| Morceau | Contenu | État |
|---|---|---|
| **M5a (ce plan)** | les 4 patrons manquants, aucun bloc à poser | prêt |
| M5b | usine de mana + portail d'Alfheim → `dragonstone_block` commandable | **session d'étude à faire** (nouveau mod : « Feu vert » de `planifier.md`) |
| M5c | `elite_crafter` commandé, posé en 8183,68,7951, lié au linker | après M5b (voir « Suite ») |

## Comparaison

| Voie | Débit par machine | Coût et énergie | Entrées, déjà automatiques ? | Tourne sans geste ? | Source |
|---|---|---|---|---|---|
| **Patrons en matrice + crafter 5×5 en place** (M5a) | ~1 craft/s (supposé) | 4 patrons vierges, 0 bloc | oui | oui | crafts.md (testé) |
| Table avancée et grille à la main | — | rien | oui | **non** (interdit) | règle 1 |
| 7×7 sans `elite_table` : `elite_auto_table` ou autre crafter | — | — | — | aucune recette chargée ; seuls PackagedExCrafting et ses extensions lisent ces tables | `pi_recipes`, chercheur |
| Dragonstone : void miner, tamis, orechid, graine, HNN, boutique | — | — | — | **n'existe pas** | scan des jars et de KubeJS, chercheur |
| Dragonstone : portail d'Alfheim (`mana_diamond_block` échangé) | à chiffrer | bloc 90 000 mana ; portail et 2 pylônes : 1 terrasteel (500 000) | diamant oui ; mana non | oui si automatisé | recettes lues ; coût d'ouverture supposé |

**Retenue** : M5a par la matrice, puis M5b par le portail (seule voie). **Plus tard** : `botanicalmachinery:alfheim_market` (demande de l'élémentium, donc un premier portail).

## Usine

| Étape | Machine et position | Entrée amenée par | Sortie rangée par | Arrêt au seuil |
|---|---|---|---|---|
| `extendedcrafting:elite_component` = 1 `black_iron_slate` + 1 `luminessence` + 2 diamants | matrice (craft) | ME | ME | à la commande |
| `extendedcrafting:elite_catalyst` = 4 `elite_component` (croix) + 1 black iron au centre (3×3) | matrice (craft) | ME | ME | à la commande |
| `rftoolsbase:infused_diamond` = 1 diamant au centre + 8 `dimensionalshard` | matrice (craft) | ME | ME | à la commande |
| `packagedexcrafting:elite_crafter` (3×3, grille ci-dessous) | matrice (craft) | ME | ME | à la commande |
| `extendedcrafting:elite_table` (5×5) | crafter 8187,68,7951, **publié seul** par le linker | ME | ME (Auto-return) | à la commande |

Grille `elite_crafter` : black iron, `me_package_component`, black iron / `elite_component`, `elite_table`, `elite_component` / black iron, `redstone_catalyst`, black iron.

- Commande de contrôle : 2 `extendedcrafting:elite_catalyst` et 4 `rftoolsbase:infused_diamond`, sans geste (consomme 8 composants, 18 black iron, 16 diamants + 4, 32 shards ; calculé). Puis `pi_ae_craft` **dry** sur `elite_table` : seul manquant attendu = `botania:dragonstone_block`.
- Gestes manuels restants : aucun pour M5a, sauf encoder les 4 patrons une fois.

## Emplacement

- Case de la maquette : Crafts géants, module 0, lot sud (crafter en place) ; patrons dans l'Assembler Matrix. Aucune case neuve.
- Agrandissement : crafter 7×7 en 8183,68,7951 ; suivants en 8181, 8179, 8177 ; 2e rangée z7953. Matrice : 1 656 places.
- À démonter et nettoyer : rien.

## Pose

1. **Disposition** : rien à poser.
2. **Objets requis** : 4 `ae2:blank_pattern` (6 au ME). Stocks lus et besoins du M5 entier (calculés) :

| Base | Besoin | Au ME | Source automatique |
|---|---|---|---|
| black iron | 59 | 106 | requester 2 (`zones/coeur-ae2.md`) |
| diamant | 48 + 9 pour le bloc | 49 580 | T6 |
| netherite (4 lingots) | 4 scraps + 4 or | débris 5 256, or 479 305 | broyeur + four, patrons existants |
| `dimensionalshard` | 32 | 12 822 | tamis poussière ; pas de seuil à lui (surveiller) |
| luminessence, slate, `redstone_ingot`, `redstone_catalyst` | ~26, 26, 8, 1 | patrons en place | glowstone, redstone, poudre, fer : au ME |
| `advanced_table` | 2 | 2 | chambre de pression (`zones/chimie.md`) |
| `me_package_component` | 1 | patron en place | ses ingrédients : **vérifier au dry** `quartz_glass` (3), `annihilation_core` (1), planches (2) |
| `dragonstone_block` | 1 | 0 | **M5b** |

3. **Ordre et retour arrière** : encoder au terminal 8185,69,8093 (craft, voir `pieges.md` et « Patrons » de `recherches.md`), shift-clic dans la matrice 8187,69,8113. Ordre : `elite_component`, `elite_catalyst`, `infused_diamond`, `elite_crafter` (`elite_table` est « craftable », clic depuis JEI ou case fantôme à vérifier). Retour arrière : sortir le patron de la matrice. Si le dry montre un ingrédient sans patron (planches, verre de quartz, noyau) : l'encoder aussi.
4. **Fini quand** : la commande de contrôle aboutit sans geste, et le dry sur `elite_crafter` ne liste que `dragonstone_block`.

## Suite : M5b (à étudier) et M5c (pose)

**M5b, données déjà lues** (quartier Magie de la maquette : « Bassins de mana », mana au ME par Applied Botanics) :
- Portail : 6 livingwood + 3 pépites de terrasteel ; `natura_pylon` = 3 pépites + `mana_pylon` (2 or, 2 manasteel, 1 mana_diamond) + 1 œil d'ender ; 2 pylônes sur 2 bassins (nombre supposé).
- Mana : mana_diamond 10 000, bloc 90 000 ; terrasteel (manasteel + mana_pearl + mana_diamond) 500 000. Ouverture ~200 000 puis ~500 par échange (supposé).
- Piste : endoflames nourries au charbon du ME, plan de formation / d'annihilation pour le bassin et le portail.
- À trouver : livingwood et livingrock automatiques, pétales, mana_pearl, générateur et son débit chiffré (3 voies), coût réel du portail, maintien des chunks.

**M5c, pose** (après M5b) : commander 1 `elite_crafter` (contrôle final du M5), 2 `ae2:fluix_glass_cable` en y66 (8184 et 8183, z7951, depuis 8185), montée droite en 8183,67,7951, crafter en 8183,68,7951. Lier avec `aeallpattern:pattern_binder` (1 au ME) : accroupi + clic droit sur le linker 8185,68,7951, puis sur le crafter. Contrôle : `voidminers:amethystine_miner` apparaît « craftable » (les blocs shining manqueront jusqu'au M6). Le crafter est alimenté par le ME comme le 5×5 (supposé pour le 7×7). Sol refermé sauf la montée.

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- Fait et vérifié (31/12) : 3 patrons en matrice (`elite_component`, `elite_catalyst`, `infused_diamond`) ; verre de quartz, noyau d’annihilation, planches ont déjà les leurs (dry). Aucun bloc posé.
- Commande de contrôle, durée mesurée : 2 catalyseurs + 4 diamants infusés arrivés sans geste, < 31 s. Dry `elite_table` : seul manquant le bloc de dragonstone.
- Écarts au plan : **patron `elite_crafter` non fait** : sa case `elite_table` demande l’objet en main ou un glisser JEI (les clics de l’agent n’atteignent pas JEI). Au M5c : commander 1 `elite_table` en plus (2e bloc de dragonstone), encoder le crafter avec, puis le commander.
- Non vérifié : patron `elite_crafter` et son dry ; `elite_table` sorti du crafter 5×5.
