# Module Ferme (x8175-8190 z8127-8165)

> **Contrôlé sur la carte : oui, le 27/12/2026** (rangées z8134, z8137, z8140). Cultures reprises des notes.

Pots élite y69 sur tiroirs y68, façade sud. Allée z8144-8148.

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
| 8137 | 8186 | tiroir seul (ancien chêne) |
| 8137 | 8187 / 8188 | melon / betterave |

- Contrôleur de tiroirs 8189,68,8140, portée 8 blocs : x ≥ 8181, z8132-8148. Place libre : z8134 x8185-8188 (2e rangée d'essences : tiroir, lien, pot élite, `inferium_farmland`, graine).
- **Essences T7 (M4a, 27/12, mesuré ~5 min)** : feu +28, air +28 (2 pots chacun), eau +28 (2 pots), `dirt_essence` +42 (3 pots) ; ~2,9/min par pot, visibles au ME sans geste. 360 de chaque : ~1 h.
- **Plein** : tiroir neuf à 4 cases, sans amélioration (512 par case, supposé). Tiroir absent ou refusant : le pot garde ses essences, rien au sol, et les reverse ensuite (testé) ; arrêt du pot une fois ses cases pleines (supposé).
- Chunk forcé : point de flux 8180,66,8133 (limite 8 000, sous le sol ; `pi_open` sur sa case).
- **Argile (27/12, mesuré)** : 1 essence d'eau et de terre par ~415 ticks par pot (~2,9/min), tiroirs → ME seuls. Patron en matrice : 2 `water_essence` + 2 `dirt_essence` → 24 `clay_ball` (~35/min). Contrôle : 48 boules commandées, arrivées seules.
- Pot élite : patron stonecutting `metal_iron_bolted` en matrice (depuis `iron_block`, **sans patron** au ME, à encoder avant d'en refaire un).
- Storage bus 8190,68,8140, face ouest, **lecture seule**. En lecture et écriture, le ME range ses objets dans les tiroirs.
- Lier un tiroir : outil de liaison (au ME), clic sur le contrôleur puis sur le tiroir. Outil de configuration en main : chaque clic inverse le verrou.
- Un tiroir cassé garde son contenu et ses améliorations.
- Pot élite : 1 perle d'ender, 2 `metal_iron_bolted`, pot en terracotta, entonnoir.
- Bûches de chêne : 6 275 au ME le 26/12/2026, le stock est bien remonté. Débits d'avant le déménagement : ~34 bûches/min avec 4 pots, ~11 blés/min avec 2.
