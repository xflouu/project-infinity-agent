# Module Blackstone (x8216-8230 z8115-8119)

> **Contrôlé en jeu le 26/12/2026** (posé, débit mesuré, arrêt vu, commande de contrôle réussie).

Sol y67 pierre lisse (vide dessous), câble y66. Chunk x8224-8239 z8112-8127 : accord du joueur.

## Cellule 1 (centre 8228,68,8117)

| Pièce | Position | Réglage |
|---|---|---|
| Glace bleue | 8228,68,8117 | ne pas casser à la main : elle ne rend rien |
| 4 `thermal:device_rock_gen` | 8228,68,z8116 et z8118 ; 8227 et 8229,68,8117 | chacun 1 `upgrade_augment_1` |
| Lave | 8227 et 8229,68, z8116 et z8118 | verre en y69 sur chaque source |
| Murs briques de pierre | 8227/8229 z8115 et z8119 ; 8226/8230 z8116 et z8118 | y68 |
| 4 bus d'import | montées : 8228 z8115 et z8119, 8226 et 8230 z8117 | sans carte, sans filtre |
| Toggle bus | 8213,66,8117 face est | coupe tout l'aval |
| Level emitter | 8213,66,8116 face sud (alimenté par 8212,66,8116) | blackstone < 4 096 ; torche éteinte |
| Flux point Chunk Loading | 8226,67,8115 | 8 000 |

- **Mesuré : 7,9 blackstone/s** ; arrêt à 4 096 (extrudeurs pleins à 64), reprise vue pendant la commande.
- Consommation : requester 2 (`crushed_blackstone` 512, lots de 32) → crusher T2 → tamis T3 n° 2 (débris < 1 024).
- Câble x8212-8215 sous le sol du module Gravier. **Ne jamais relier l'aval (x ≥ 8214) par un autre chemin** : le toggle ne couperait plus.
- **Câble en x8208-8223 : chunk x8208-8223 z8112-8127 non confirmé forcé** (hors accord). Loin de la base, la cellule peut être coupée.

## Agrandir sans rien démonter

2e cellule centre 8222,68,8117 (x8220-8224, câble déjà dessous) ; 3e centre 8228,68,8109 (câble en branche depuis x8228). Toutes derrière le même toggle bus. Refaire la glace bleue : glace (tonneau d'eau + boule de neige), marguerite pure posée à côté de la case finale sur de la terre, deux transformations (~1 min), puis la marguerite revient en 8186,68,8209.

Patrons à la matrice : fire charge, invar, constantan, engrenages or et constantan, extrudeur, composant I, levier, toggle bus.
