# Quartier Mobs (x8200-8215 z8001-8017)

> **Contrôlé sur la carte : oui** : rangée z8004 le 01/01/2027 (blocs et sol) ; les autres le 26/12, seuils relus pour le wither seulement.

Machines y68, façade sud. Épines de câble y66 z8013 et z8008. Allée z8018-8022.

| Rangée | Chaîne | Chambre | Fabricateur | Butin, seuil | Prédictions |
|---|---|---|---|---|---|
| z8014 | dragon | 8203 | 8201 œufs, 8205 souffle | 8 / 64 | 32 |
| z8014 | wither squelette | 8209 | 8211 | crâne 16 | 8 |
| z8014 | blaze | 8213 | 8215 | bâton 256 | 4 |
| z8009 | slime | 8201 | 8203 | boule 512 | 8 |
| z8009 | **wither** | 8205 | 8207 | nether star 256 | 8 |
| z8009 | piglin | 8209 | 8211 | or 1 024 | 4 |
| z8009 | mouton | 8213 | 8215 | laine blanche 256 | 8 |
| z8004 | **phantom** | 8205 | 8207 | membrane 128 | 8 |
| z8004 | **poule** | 8203 | 8201 | plume 64 | 4 |
| z8004 | **enderman** | 8209 | 8211 | cristal de l'End 16 | 4 |

- **Phantom** (27/12) : point de flux 8206,68,8004 (8 000 FE/t, sans Chunk Loading) ; export y68 z8003, émetteurs y68 z8002, imports y67 z8004, câble y66 x8205 depuis z8007 + épine z8003. ~31 membranes/min (mesuré, précision 45 %). Après l'arrêt : jusqu'à ~200 membranes (file du fabricateur) et ~40 prédictions (64 matrices d'avance), calculé. Modèle sorti du Deep Learner du joueur. Rangée pleine côté z8004 (reste 8213 et 8215).
- **Poule et enderman** (01/01) : points de flux 8202 et 8210,68,8004 (8 000, sans Chunk Loading), épine y66 z8003 x8201-8211, sans façade. Vu : plumes 55→244 (la file déborde), cristaux 12→16 ; arrêt et reprise testés ; marche de loin non vue.

- Pour une machine en z : export y68 z-1, émetteur y68 z-2, import y67 sous la machine. Flux point entre chambre et fabricateur, 8 000 FE/t. Chunk Loading sur 8204 et 8210,68,8014.
- **Stocks lus le 26/12/2026** : 107 crânes, 98 œufs, 1 382 souffles, 2 671 slimes.
- **Wither** (mesuré le 26/12) : 15 s par simulation ; 8 étoiles sur les 36 premières ; précision 17,75 % à 42 données. Le bus garde 64 matrices d'avance : après l'arrêt, jusqu'à 64 simulations de plus. Colonnes de câble y68 façadées en briques, comme les autres chaînes (vu le 01/01) : aucun trou.
- Matrices : requester 2, 128 par lots de 32. Elles consomment de l'argile (1 boule = 16).
- Ghast et piglich iront au lot sud (pas construit).
- Modèle simulable à 6 données : 1 par mob tué avec le Deep Learner sur soi.
- **x8192-8207 z8016-8031 forcé** (27/12) : point de flux sous le sol 8206,66,8016 (8 000, Chunk Loading), relu à l'écran.
- Reprise des 7 chambres testée le 26/12 (prédictions retirées du ME : la chambre reçoit des matrices). Arrêt et reprise du fabricateur : testés sur le wither.
