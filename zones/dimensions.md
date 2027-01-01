# Hors de la base

> **Contrôlé sur la carte : mining dimension oui (6 azurine et 2 caerium), Nether oui (T6 monté case par case), le 26/12/2026.**

## Vrai Nether : mineur T6 caerium

- Contrôleur **1017,15,1033**, structure x1013-1021 y9-15 z1029-1037 : 44 cadres, 35 vitres, 9 modificateurs d'objets, 1 d'énergie (1017,9,1036). Couche y9 = plancher.
- 634 989 FE/t, 500 ticks, objets ×512 (lu sur le contrôleur). Point de flux 1017,15,1032 : Bypass Limit et Chunk Loading.
- Sortie : transporteur ultimate 1018,15,1033 en Pull → coffre dimensionnel 1019,15,1033 → module Arrivée. Un seul type de drop par cycle, par 512.
- Accès : portail de l'avenue, puis `pi_move` 1018,10,1039 ; retour par le portail 1011,6,1025. Sous le plancher : vide jusqu'à y5, rien à y9 dans les coins.
- **Changer de palier** : construire le plancher d'abord (pas de `item` par case dans `pi_place blocks` : un appel par bloc), démonter contrôleur en premier, contrôleur neuf en dernier. Pièces du T5 au ME (48 cadres, 37 vitres, 7+1 modificateurs, `azurine_miner`).
- Les 8 mineurs T1 ont été retirés par le joueur (non vérifié en jeu). Ne pas démonter ce qui reste de leur réseau.
- **Dangers** : puits 1012,1026 de y48 à y5 ; bouchon de gravier x1011-1013 y21-47 z1025-1027 sous une mer de lave. Portail haut 1020-1021,65-67,1022 éteint exprès.

## Mining dimension (`jamd:mining`), y256, midi permanent

| Quoi | Position | FE/t |
|---|---|---|
| 2 sp_6 | 8198,8181 ; 8200,8181 | 4 096 chacun |
| 2 panneaux caerium | contrôleurs 8247,256,8199 et 8247,256,8167 ; plugs z-1 (Bypass Limit, Chunk Loading) ; emprise x8243-8251, contrôleur z±4, y262 au plus | **744 337** chacun, lu |
| Flux plug | 8199,256,8182 | Chunk Loading, ne pas casser |
| 7 panneaux azurine | contrôleurs y256 : 8215,8183 ; 8231,8183 ; 8247,8183 ; 8215,8199 ; 8231,8199 ; 8215,8167 ; 8231,8167. Face vitrée y261 | 130 584 chacun, lu |
| Leurs flux plugs | contrôleur z-1 | limite 800 000, Chunk Loading |

- **SNA** (31/12) : y256 z8185, QE `dechets` 8196, SNA 8197, QE `po` 8198. Faces relues le 01/01, justes. **Ne reçoit rien et ne recevra rien** : radiation active, les QE refusent les déchets (`zones/nucleaire.md`).
- Un panneau Void se construit **au-dessus** du contrôleur, un mineur en dessous.
- Terrain : herbe plate à y255, pas de passerelle. Accès : portail 8192,68,8188 (clic droit) ↔ 8192,256,8188.
- **Pose** : le Multibuilder refuse (« need 8 more Null Modifier », même avec 8 en inventaire). Poser au `pi_place` : contrôleur, plug, supports temporaires, croix y257, 4 colonnes à 4 cases ; puis bloc au centre de la croix + une marche, monter y258 et poser tout le dessus depuis (-2,0). Retirer ensuite les supports. 8215,8167 sert de modèle.
- Toit d'un grand panneau (y262) : monter à y260 sur une colonne provisoire au centre, tout se pose de là. Colonnes : supports provisoires en escalier.
- Lire la production : clic droit sur le contrôleur, le chat donne « POTENTIAL: … RF/tick » (buffer plein : « NOT GENERATING », normal).
- sp_8 : 4 sp_7 + 2 œufs + 3 `photovoltaic_cell_6` → 2 sp_8. Améliorations : 20 efficacité, 10 transfert, 10 capacité.
- Démonté, un panneau garde ses améliorations ; un craft les efface.
