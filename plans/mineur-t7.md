# Lot : mineur Void T7 (`voidminers:amethystine_miner`) par une commande au ME

Écrit par la session d'étude le 27/12/2026 (lu : `pi_recipes`, KubeJS, jars, configs ; **rien testé en jeu**). Quartiers : Cœur AE2, Fonte (morceau 1), puis Ferme/Mystical, Crafts géants, Nucléaire. Fiches à lire pour le morceau 1 : `zones/coeur-ae2.md`, `zones/fonte.md`.

**Le point dur : le gaz shining demande de l'antimatière**, donc un étage nucléaire entier (décidé, voir plus bas). Les morceaux 1 à 4 avancent sans l'attendre.

## Ordre des morceaux

| # | Morceau | Décision du joueur ? | Commande de contrôle |
|---|---|---|---|
| 1 | Pièces de structure + diamant blanc | **non** | voir « Pose » |
| 2 | Éclipse (goo T4, cristal de temps, crusher T2) | **non** | 4 `justdirethings:eclipsealloy_ingot` |
| 3 | Ferme de goo → `blockbreakert2` | **non** | 2 `justdirethings:blockbreakert2` |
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
| **Éclipse** A. crusher T2 en place : 64 blocs netherite + 8 `time_crystal` + goo T4 (non consommé) → 256 bruts, puis four | 4 ticks, 160 000 FE | 768 débris avec le triplement (1 047 au ME) | netherite oui ; cristal de temps non | oui | lu |
| B. même crusher, recette T1 : 16 + 4 → 64 | plus petit lot | autre structure | idem | oui, mais il faudrait un 2e crusher | lu |
| C. goo T4 sur bloc de netherite (`raw_eclipsealloy_ore`) | 4 800 ticks de base par bloc | ferme de goo | idem | à tester | lu jar |
| **Celestigem** A. goo T3 sur bloc de diamant | ~4 min, 3-4 gemmes (testé à la pioche) | diamant au ME | oui | à automatiser (morceau 3) | `recherches.md` |
| B. Awakening Altar / C. Draconic | consomment la celestigem, ne la font pas | — | — | — | grep KubeJS + `pi_recipes` : **pas d'autre source** |
| **Essences** A. Botany Pots (`fire/air/water/earth_seeds`) | 1 essence / 1 800 ticks de base par pot ; pot élite non mesuré | pots, graines (agglomeratio + inferium + graine palier 1) | oui après le craft des graines | oui (tiroirs + bus) | lu jar |
| B. Essenceforge T1 | 64 essences / 400 ticks par graine, 3 types au plus | 1 M FE + 100 mB d'ether gas par cycle, multibloc 5×5 | ether gas : aucune source montée | oui | lu |
| C. graine + farmland MA à la main / fermier AA | plus lent | — | — | partiellement | non chiffré |
| **Shining** A. nucléosynthèse : thermo enrichi + antimatière du **SPS** | 1 mB d'antimatière par enrichi, 2 000 ticks par lot de 9 | voir « Antimatière » | non | oui, une fois monté | lu |
| B. idem, antimatière de l'Event Horizon (mm) | 4 000 polonium → 5 mB | exige déjà un nucléosynthétiseur (donc 2 pastilles) + 2,14 G FE par cycle | non | oui | lu |
| C. pastilles en butin (table FTB « mythic » ; une récompense de quête) | aléatoire / unique | 0 | non | **non** | lu `ftbquests` |

**Retenu** : diamant A, éclipse A, celestigem A, essences A (mesurer 4 pots ; B si trop lent : à 4 pots par élément sans bonus, 360 essences de chaque ≈ 2 h 15, calculé), shining A (seule voie durable). **Plus tard** : Essenceforge (T2+), Event Horizon.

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
| Éclipse (M2) | crusher T2 8203,69,8120, fournisseur 8205,69,8121 ; puis four | ME | en place | level emitter sur l'ingot |
| Goo : ferricore, celestigem (M3) | à placer (Ferme) : goo T3 + plan de formation + plan d'annihilation sur sous-réseau (même motif que les cristaux) | ME | sous-réseau → ME | storage bus filtré + seuil |
| Essences (M4) | pots élite (Ferme z8137/z8134 ou quartier Mystical) | — | tiroirs + bus | tiroir plein |
| Element ingot (M4) | Mechanical Empowerer T1 (maquette, module des machines de mods) | ME | port de sortie | à la commande |
| Contrôleur T7 (M5-M7) | Elite Package Crafter 8183,68,7951, linker 8185,68,7951 | linker | le crafter, au ME | à la commande |

- Commande de contrôle (lot entier) : **1 `voidminers:amethystine_miner`**, sans geste.
- Gestes manuels restants : pose des blocs ; tant qu'aucune décision : black iron (autel, HDPE), antimatière ; **en plus, à étudier au M2** : budding amethyst (table compressée Avaritia, non lue par le linker), échos/sculk du goo T4 (pièces posées une fois).

## Emplacement

- Case de la maquette : M1 aucune machine neuve (Cœur AE2 et Fonte en place). M5 : Crafts géants, module 0, lot sud, **8183,68,7951**. M6 : quartier Nucléaire (maquette : 4 fissions 7×7×7, SPS, Event Horizon). M7 : Nether, à la place du T6 ou à côté (décision).
- Agrandissement : crafters tous les 2 blocs vers l'ouest sur z7951 (`zones/crafts.md`) ; le fournisseur étendu du four laisse 27 cases de patrons ; goo : un bloc de goo nourrit 6 faces, prévoir la place d'une 2e goo.
- À démonter et nettoyer : M1 rien. M7 si remplacement : mineur T6 (Nether x1013-1021 y9-15 z1029-1037), pièces au ME, `zones/dimensions.md` à jour.

## Pose

### Morceau 1 : pièces et diamant blanc (aucun bloc posé)

1. **Disposition** : terminal d'encodage 8185,69,8093 ; matrice ouverte en 8187,69,8113 ; fournisseur du four **8208,68,8045** (plein, 9/9), four 8207,68,8045 ; on y accède par z8046. Chunk x8208+ non confirmé forcé : rester à côté pendant la commande.
2. **Objets** (stocks à lire) : ~5 patrons vierges ; 1 `expatternprovider:pattern_provider_upgrade` (2 `ae2:capacity_card` + 1 `engineering_processor`).
3. **Ordre et retour arrière** :
   a. `pi_ae_craft` dry : 44 `amethystine_frame`, 25 `glass_panel`, 8 `amethystine_item_modifier`, 2 `amethystine_speed_modifier`, 2 `caerium_energy_modifier`, 11 `amethystine_block`, 2 `silentgems:white_diamond`. N'encoder que ce qui manque (patrons de craft → matrice). Les modificateurs améthystine demandent les caerium, le cadre le cadre caerium.
   b. `pi_ae_stock` : `white_diamond_nether_ore` > 0. S'il est à 0, s'arrêter et le noter (le T6 en sort au cycle).
   c. Clic avec l'amélioration sur le fournisseur 8208,68,8045 → fournisseur étendu (36 cases). Relire les 9 patrons : ils doivent y être encore (**supposé**). Encoder en traitement : 1 `silentgems:white_diamond_nether_ore` → 1 `silentgems:white_diamond`, le ranger là.
   - Repli si l'amélioration échoue : fournisseur ME en 8207,69,8045 (sur le four, face d'entrée) + câble verre fluix 8208,69,8045 pour le relier ; vérifier à la carte que le résultat revient au ME, sinon tout retirer.
4. **Fini quand** : la liste du point a, commandée pour de vrai, arrive sans geste ; une cuisson d'acier ou de verre passe encore (four intact).
- Commande de contrôle du M1 : **2 `silentgems:white_diamond` + 44 `amethystine_frame` + 8 `amethystine_item_modifier` + 2 `amethystine_speed_modifier`**.

### Morceaux 2 à 4 (à détailler par une session d'étude avant pose)

- **M2** : goo T4 = goo T3 + 4 sculk, 2 sculk_shrieker, 2 `echo_shard` (écho : tamis end stone, chance faible ; sculk : source à chercher). Cristal de temps : `budding_amethyst` + goo T4 → bloc bourgeonnant, récolte au breaker (à automatiser). Puis 1 patron au fournisseur du crusher (7e) et 1 au four. Vérifier que la recette T2 tourne avec 64 blocs par le port d'entrée.
- **M3** : goo T1 (bloc de fer → ferricore, pour `blockbreakert1`) et T3 (diamant → celestigem). Un seul goo T3 doit faire les deux (palier supérieur, supposé). Tester : le plan d'annihilation ne casse pas le bloc de diamant (réseau qui ne l'accepte pas), et le nourrissage automatique de la goo (perle d'ender, Clicker ou dropper : non vérifié). `justdirethings` : ressources à vérifier (« feu vert »).
- **M4** : 40 essences + 1 fer → lingot d'élément simple, ×4 éléments → `element_ingot`. 400 000 FE par craft. Structure T1 : dark steel, end steel, `fake_mob_masher`, ventilateurs, circuits, 2 ports d'objets, 3 ports d'énergie, contrôleur (2 blocs de cristal renforcés émeraude et diamatine). Fournisseur bloquant : un élément à la fois.

## Décisions du joueur (27/12)

1. **Antimatière : oui.** SPS à sa place sur la maquette (quartier Nucléaire), productions augmentées en conséquence. Soleil des Solar Neutron Activators : entangloporteurs quantiques + mining dimension. Plan : `plans/antimatiere.md`.
2. **Black iron : l'automatiser**, aucun geste à la main. Plan : `plans/black-iron.md`.
3. **Le T7 remplace le T6 dès que possible.** Garder le T6 en marche jusqu'à ce que le T7 soit prêt à poser.

## Lignes à ajouter à `recherches.md`

```
## Mineur T7 (lu le 27/12 ; `plans/mineur-t7.md`)
- Diamant blanc : mineur T6 Nether (`white_diamond_nether_ore`, filtre A) puis four. Lu.
- Shining : seule source = nucléosynthèse (thermo enrichi + antimatière) ; T7 ≈ 2 216 mB avec les 2 pastilles = 22 M mB de déchets (SPS 1 000 Po/mB). Décision joueur. Calculé.
- Éclipse : crusher T2, 64 blocs netherite + 8 time_crystal + gooblock_tier4 (gardé) → 256 bruts → four. Lu.
- Cristal de temps : goo T4 sur budding_amethyst ou bloc de cristal de temps. Celestigem : goo T3 seulement. Lu.
- element_ingot : essences feu/air/eau/terre (Botany Pots 1 800 ticks, ou Essenceforge T1 + ether gas) ×40 + fer au Mechanical Empowerer. Lu.
- Énergie T7 : 6 000 × 1,8 par objet améthystine × 1,22 par vitesse × 0,75 par énergie caerium ; 8+2+2 = 554 000 FE/t, ~1 870/min. Calculé.
```

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- Fait et vérifié :
- Commande de contrôle, durée mesurée :
- Écarts au plan :
- Non vérifié :
