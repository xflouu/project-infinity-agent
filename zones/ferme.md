# Module Ferme (x8175-8190 z8127-8165)

> **Contrôlé sur la carte : oui, le 27/12/2026** ; pots nether relus le 01/01/2027. Autres cultures reprises des notes.

**26 pots ultra à entonnoir** y69 sur tiroirs y68 (02/01, relus un à un), façade sud. Allée z8144-8148. Patron du pot ultra en matrice (star + 2 blocs de diamant + pot élite à entonnoir).
- Pose : un pot à la fois (casser, ramasser, ranger, `pi_ae_get` 1 ultra, poser, attendre 10 ticks, terre, graine, relire). La canne se met par l'écran (shift-clic). Inventaire plein = terre et graine perdues de vue.
- **Tiroirs pleins (02/01)** : les pots gardent leur production (feu, air, eau, terre élémentaire, nether). Débit non mesurable ; terre +39 en 5 min. Agrandir le stockage avant d'ajouter des pots.
- Vu en jeu, autre que le tableau : 8183,8140 = cactus ; 8184 et 8185,8140 = chêne (8184 était vide, graine remise).

| z | x | Culture |
|---|---|---|
| 8140 | 8181 | canne à sucre |
| 8140 | 8182 | blé |
| 8140 | 8183-8185 | chêne |
| 8140 | 8186 | chêne noir |
| 8140 | 8187 / 8188 | carotte / patate |
| 8137 | 8181, 8182 | **feu** (`fire_seeds`) |
| 8137 | 8183 | **air** |
| 8134 | 8181 / 8182 | **air** / **eau** |
| 8134 | 8183, 8184 | **terre élémentaire** (`earth_seeds`) ; `earth_essence` montée au ME vue (16 → 56) |
| 8137 | 8184 | **eau** (`water_seeds` sur `inferium_farmland`) |
| 8137 | 8185 | **terre** (`dirt_seeds`) |
| 8137 / 8134 | 8186 et 8189 en z8137, 8189 en z8134 | **nether** (`nether_seeds` sur `prudentium_farmland`, refusé sur terre et inferium) |
| 8137 | 8187 / 8188 | melon / betterave |

- **Fleurs Botania** (31/12, vu) : z8134 x8185 blanche, 8186 brune, 8187 rouge, 8188 gris clair ; terre + la fleur en graine ; tiroirs `oak_1` liés.
- Contrôleur de tiroirs 8189,68,8140, portée 8 blocs : x ≥ 8181, z8132-8148. Rangées z8134 et z8137 pleines jusqu'à 8189 ; suite : lot sud (z8151-8164).
- **Essences T7 (M4a, 27/12, mesuré ~5 min)** : feu +28, air +28 (2 pots chacun), eau +28 (2 pots), `dirt_essence` +42 (3 pots) ; ~2,9/min par pot, visibles au ME sans geste. 360 de chaque : ~1 h.
- **Netherrack (01/01, mesuré)** : ~2,4 `nether_essence`/min par pot, ~22 netherracks/min pour 3. Matrice : 8 essences → 24. Requester 2 : 384, lot 48. Commande de 48 aboutie sans geste ; stock 278 → 398.
- **Plein** : tiroir neuf à 4 cases, sans amélioration (512 par case, supposé). Tiroir absent ou refusant : le pot garde ses essences, rien au sol, et les reverse ensuite (testé) ; arrêt du pot une fois ses cases pleines (supposé).
- Chunk forcé : point de flux 8180,66,8133 (limite 8 000, sous le sol ; `pi_open` sur sa case).
- **Argile (27/12, mesuré)** : 1 essence d'eau et de terre par ~415 ticks par pot (~2,9/min), tiroirs → ME seuls. Patron en matrice : 2 `water_essence` + 2 `dirt_essence` → 24 `clay_ball` (~35/min). Contrôle : 48 boules commandées, arrivées seules.
- `metal_iron_bolted` : patron stonecutting en matrice (depuis `iron_block`).
- Storage bus 8190,68,8140, face ouest, **lecture seule**. En lecture et écriture, le ME range ses objets dans les tiroirs.
- Lier un tiroir : outil de liaison (au ME), clic sur le contrôleur puis sur le tiroir. Outil de configuration en main : chaque clic inverse le verrou.
- Un tiroir cassé garde son contenu et ses améliorations.
- Pot élite à entonnoir et tiroir : patrons en matrice (terre cuite et brique au four 8207).
- Bûches de chêne : 6 275 au ME le 26/12/2026, le stock est bien remonté. Débits d'avant le déménagement : ~34 bûches/min avec 4 pots, ~11 blés/min avec 2.
