# Module Netherrack : uranium (x8216-8238 z8086-8090)

> **Contrôlé sur la carte : oui, le 26/12/2026** (sol, câbles, 2 tamis, flux points). Maquette : module Netherrack, lot nord, premier tamis.

Au-dessus du vide tout autour (aimant allumé pour casser). Sol pierre lisse y67 ; câble y66 z8088 venant de 8214. **Chunk x8224-8239 z8080-8095 non forcé** : les tamis ne tournent que joueur présent (supposé).

## 2 tamis mécaniques Ex Deorum (tamis diamant), S1 x8233, S2 x8235

| Pièce | Position (x = 8233 ou 8235) | Réglage |
|---|---|---|
| Tamis | x,68,8088 | 40 FE/t lu ; 1 broyée / 5 s calculé |
| Point de flux | x,68,8087 | limite 1 000, réseau du joueur |
| Import (sorties) | face haut du câble x,67,8088 | sans filtre |
| Export (entrée) | câble x,68,8089 face nord | `exdeorum:crushed_netherrack`, carte redstone « actif avec signal » |
| Émetteurs | câble 8234,68,8089, faces ouest (S1) et est (S2) | `mekanism:ingot_uranium` < 96, torche éteinte |

- Montée des câbles : 8233-8235,z8089 et 8233/8235,z8088 (trous voulus dans le sol).
- Netherrack broyée : requester 2, ligne 128 / lots de 32, patron au crusher T2.
- Morceaux → minerai (compacteur) → poudre → lingot : chaîne de la fonte (`zones/fonte.md`). `mekanism:dust_uranium` ajoutée à l'export 8205,69,8045.
- Mesuré : ~3,5 lingots/min pour les deux. **Arrêt et reprise testés.** Après l'arrêt, chaque tamis finit ses 64 broyées (~35 lingots de plus, calculé).
- Le cobalt (`exdeorum:cobalt_ore_chunk`) n'est pas compacté : il s'accumule, borné par la netherrack (1 280 au ME). Limiter les sorties quand une source continue de netherrack existera.
- Mettre un tamis diamant : ouvrir le tamis et shift-cliquer (le clic droit sur le bloc ouvre l'écran). Poser un point de flux contre lui : accroupi.

## Agrandir

S3 en 8237,68,8088 : même motif, tronc y66 prolongé de 2, émetteur sur un câble 8236,68,8089 (face est).
