# Quartier Magie (allée x8159-8190 z7976-7980 ; Botania lot sud x8176-8189 z7981-7997)

> **Contrôlé sur la carte : oui** — ardoises 27/12/2026 ; Botania 01/01/2027 (portail et 2e étage compris).

## Apothicaire et pâquerette (M5b1-2)

| Quoi | Position | Réglage |
|---|---|---|
| Fournisseur apothicaire | 8187,70,7981 | bloquant ; seau d'eau, 4 pétales, poudre d'os, graine (cet ordre ; bloqué : clic main vide) |
| **Endoflame : commander 1 à la fois** | — | bloquant aveugle à l’apothicaire : bloqué → Cancel au CPU, reposer l’apothicaire. Correctif non testé : « verrouiller jusqu’au résultat », fleur renvoyée au fournisseur |
| Hopper / dropper / clock | 8187,70,7982 / 8187,69,7982 (bas) / 8188,69,7982 | clock 3/3 |
| Embouteilleur, export eau, fournisseur seau | 8187 / 8186 / 8188,68,7996 | |
| Pâquerette | 8178,68,7983 | bois 8177, pierre 8179 ; fournisseur à câble 8178,68,7981 (`stone`→`livingrock`, `oak_log`→`livingwood_log`) ; sous-réseaux bleu (pose, z7982 y69) et rouge (casse, y68) ; retour 8180,68,7981 ; requester 3 ; agrandir au sud |

## Ramassage, mana, infusion (M5b3-4)

- **Routeur 2** 8183,68,7985 + import 8182 : 2 aspirateurs en liste **blanche** (pâquerette, seau, endoflame, runes, terrasteel ; dragonstone_block). Un module neuf est en liste noire.
- Bassins C 8177,68,7988, A 8179, B 8185 ; relais C→A 8177,68,7987 (coupé sous ~333 000), A→B 8179,68,7987.
- **Champ** : 23 endoflames y68 + 23 sur terre y69, x8180-8184 z7992-7996. Diffuseurs bas 8177 (sans lentille), 8179 et 8185,68,7994, 8178,68,7992 ; hauts 8179 et 8185,70,7993, 8178 et 8186,70,7995 (décalés). **7 avec `lens_power`** (8 en tout). Est → B, ouest → A (bas z7992 → C). Agrandir : même motif dans un autre module, pas de 3e étage.
- **Débit** : ~1 140 mana/s (01/01, 245 s) ; ~840 sans lentilles. Terrasteel en 45 s, bassins pleins.
- **Lecture** : baguette mode Function, viser un bassin ; barre teintée sur toute la largeur = **pleine** (sombre ≠ vide, le vide est gris).
- **Charbon** : export `minecraft:coal` 8182,67,7997 → distributeur 8182,68,7997, clock 8183 **9/9**. Arrêt bassin C plein : comparateur 8177,68,7989 → poudres → répéteur 8181,68,7997 (vu à 32/32 ; **pas revu à 9/9**).
- Infusion : fournisseur 8176,69,7988 bloquant ; dropper 8177,69,7988 ; routeur 1 8176,68,7986 → import 8176,68,7985.
- `twig_wand` Bind/Function : regard en l'air, `press sneak` ×6, `use` down, `sneak`, `use` up. Lier : `sneak` + `use_on` le diffuseur, vérifier `boundTile` (NBT), puis `sneak` + `use_on` la cible (revient à 0). **Une sélection restée lie le diffuseur cliqué ensuite** : relire la cible à la baguette.
- Points de flux et chunks forcés : 8187,68,7995 ; 8189,66,7982.

## Autel runique (M5b5)

- Autel 8188,68,7988 ; dropper 8188,70,7988 (bas) + clock 60/60 ; puits de briques y69 ; fournisseur 8188,70,7989 bloquant « redstone bas » (verrou comparateur + torche) ; baguette : distributeur 8188,68,7987 + clock ; diffuseur 8186,68,7988.
- Patrons (ingrédients + 1 `livingrock`) : `rune_water`, `rune_fire`, `rune_earth` (→2), `rune_mana` (→1). **`rune_air` sans patron** : aucune source de plume (2 runes au ME).

## Plaque terrestre (M5b6)

- Sol x8184-8186 z7983-7985 : **pierre vivante coins et centre, lapis aux 4 milieux**. Plaque 8185,68,7984.
- Dropper 8185,69,7984 + clock au-dessus ; fournisseur 8186,69,7984 bloquant (montée x8187 z7984) : manasteel + perle + mana-diamant → terrasteel.
- **Étincelles** sur la plaque et les bassins A, B, C.
- Commander **1 à la fois** (déduit) ; ~7 min par lingot en continu (calculé). L'aimant ramasse les objets près des bassins.

## Portail d'Alfheim (M5b7) — ouvert, 3 dragonstone commandés sans geste

- Plan z7990 : cœur 8182,68 ; bois vivant et bois lumineux (x8180/8184 y70, 8182 y72), coins vides.
- Pylônes de nature 8179 et 8185,69,7988 (sur A et B ; ouvrir demande 100 000 dans chacun).
- Dropper 8182,69,7991 (face nord) + clock ; fournisseur 8181,69,7991 bloquant : `mana_diamond_block` → `dragonstone_block`.
- Refermé : baguette (Function) sur le cœur. Tenue après redémarrage non vue.

## Blood Magic : usine d’ardoises (finie, 2 `compressed_slate` sans geste)

| Quoi | Position | Réglage |
|---|---|---|
| Autel palier 3 | 8167,69,7989 | 8 runes y68, 20 y67, piliers aux coins |
| Virtual Sacrificer | 8171,68,7989 | dragon Self Aware, lié |
| Point de flux / export | 8172,68,7989 (100 000) / 8171,67,7989 haut | `end_prediction` |
| Fournisseur | 8166,69,7989 | bloquant « redstone bas » ; `stone`→`blankslate` |
| Import | 8168,69,7989 ouest | `blankslate`, vitesse |
| Comparateurs | 8167, 8166,69,7988 | autel → fournisseur ; redstone z7987 |

9 `blankslate` → 1 `compressed_slate` (matrice). 32 LP/s, chunk forcé. **Jamais de dague** (joueur, 27/12) ; retirer l'objet de l'autel perd la progression.
