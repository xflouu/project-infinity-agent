# Module Netherrack : uranium (x8216-8238 z8086-8090)

> **Contrôlé sur la carte : oui, le 26/12/2026** (sol, câbles, 2 tamis, flux points). Maquette : module Netherrack, lot nord, premier tamis.

Au-dessus du vide tout autour (aimant allumé pour casser). Sol pierre lisse y67 ; câble y66 z8088 venant de 8214. **Chunk x8224-8239 z8080-8095 forcé** (27/12, Chunk Loading sur le point 8233,68,8087) ; marche de loin non testée.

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
- **Cobalt automatique (27/12, en marche)** : sur chaque tamis, 2e émetteur `common_ore_library:cobalt_ingot` < 64, face bas des câbles 8233 et 8235,**69**,8089 (reliés par 8234,69,8089), ancre sur le dessus du câble du bus. Requester 3 : lingot 64 par 8 (chunks → minerai → four, patrons existants). Mesuré : ~1 lingot/min ; 5 → 14 vu. L'arrêt à 64 n'est pas encore vu.
- **Netherrack non renouvelée** : 956 au ME + 147 broyées (27/12), soit ~90 lingots. Suite possible : bassin de mana `botania:mana_infusion/netherrack_dupe` (1 → 2), lu, non monté.
- Mettre un tamis diamant : ouvrir le tamis et shift-cliquer (le clic droit sur le bloc ouvre l'écran). Poser un point de flux contre lui : accroupi.

## Agrandir

S3 en 8237,68,8088 : même motif, tronc y66 prolongé de 2, émetteur sur un câble 8236,68,8089 (face est).
