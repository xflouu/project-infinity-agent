# État actuel

Vu le 02/01/2027. Enchaînement arrêté par le joueur ; prochaine action : finir E3 quand l'antimatière le permet.

## Où on en est

- **Étape du plan** : étape 4 pour les mineurs (T6), étape 3 pour le tamis (T3) et 2 pour le crusher (T2). Paliers : `progression.md`.
- Finis : Fonte, Chimie, Blackstone, HDPE, sang, alliage, T6, M4c (`zones/empowerer.md`), mana/terrasteel (01/01, ~1 140 mana/s)
- **Prochains lots** (de vraies usines ; étude d'abord) :
  - Finis : tour des anciennes usines, 4 mobs, `plans/gestes.md` (01/01).
- **Supremium : fini** (01/01), commande de 8 au ME sans geste, stock 16 (`plans/supremium.md`).
- **Mineur T7** (`plans/mineur-t7.md`, décidé 27/12) : il remplace le T6 dès que possible ; antimatière oui (SPS à sa place sur la maquette).
  - M5b et lot restes finis. Reste : tenue du portail après redémarrage (`zones/magie.md`).
  - **Préparation M7** : pièces du T7 au ME sauf shining. **Crafter 7×7 posé et prouvé (01/01)** par PackagedAuto (`zones/crafts.md`). Reste à encoder le mineur au 1er `shining_alloy_block`.
  - Chunks cœur AE2 et câble x8194 forcés (`plans/chunks.md`).
  - Mineur à uranium : `zones/arrivee.md`, arrêt à 16 000 lingots.
  - **Antimatière** : **SPS en marche** (01/01), antimatière au ME sans geste, réacteur au palier 52. Reste : filtre de l’émetteur 8279,71,7873 (glisser l’antimatière depuis JEI, **geste joueur**) puis seuil 2 300. E3 **pas fini** (`plans/sps.md`) : attend l’antimatière (785 mB le 01/01 au soir, ~4,8 mB/min de jour ; 2 216 requis).
  - **Agrandir tout goulot sans redemander** (joueur, 27/12).
- **Alliage thermonucléaire : fini** (01/01), 19 blocs (`zones/chimie.md`). Petit réacteur « Active » sans combustible.
- Tamis : arrêts par seuils testés (`zones/gravier.md`).

## M6 du T7 : fini (01/01)

- Pastilles Po et Pu autonomes : chunks du réacteur et de la turbine forcés (décision du joueur), requester 3 (Po décoché depuis le SPS, Pu 80), +16 de chaque en 5 min, joueur à la base (`zones/nucleaire.md`).
- Après un redémarrage du serveur, réarmer au bouton. Les deux lignes peuvent tenir 2 CPU sur 3.
- M7, `plans/sps.md` : E1 et E2 finies (01/01). E3 : cristalliseur posé, thermonucléaire prouvé.

## Chiffres

| Quoi | Valeur | Source |
|---|---|---|
| Production d'énergie | ~2 411 000 FE/t | calculé : 2 caerium + 7 azurine + 2 sp_6 (chacun lu) |
| Demande | 1 036 001 FE/t (reçu 1 036 002) avec le T6 | lu au contrôleur de flux (11 plugs, 30 points) |
| Mineur T6 | 634 989 FE/t, 500 ticks, ×512 ; ~1 720 objets/min | lu / mesuré |
| Tamis T3 / crusher T2 / pierre / mana | 80 / 160 graviers/s / 60 pierres/s / 1 140 mana/s | mesuré |
| Stocks | diamant 49 900, osmium 64 761, caerium 9 150, azurine 5 696, redstone 10 041, obsidienne 5 008, plomb 66 075 (`thermal:`) | lu au ME |

## Décisions qui attendent le joueur

0. SPS plus rapide : turbine en « Dumping excess » + règle `elec` du programme assouplie, pour brûler 20 puis 52 mB/t quelle que soit la demande (`plans/sps.md`). Touche une garde du réacteur.
1. **Décidé le 27/12 : activer « Chunk Loading » (Flux Networks) dès que c'est nécessaire**, sans redemander. Une usine finie doit marcher joueur loin. Liste à activer : `plans/chunks.md`.
2. **Décidé le 27/12** : grand réacteur alimenté par le ME, par paliers jusqu'à 52 mB/t, arrêts testés à vide d'abord (`plans/antimatiere.md`). Eau : Water Condenser T1 puis T2.


## Réserves à ne pas dépenser

- 6 nether stars (256 au ME le 27/12), 4 `dragon_heart`, 4 composants 64k (joueur).

## À vérifier en jeu

- Place au ME : ~325 000 octets libres (27/12). Patrons `256k` mis par le joueur : s'en servir quand la place manque (pas les 4 composants 64k réservés).
- Marche de loin (01/01) : mineur T6, cobalt, tamis T3 n° 2, wither, pots vus ; latex, eau, LP, mana, condenseur, uranium non jugés.
- Crusher T2 de loin : non jugé. Portail après reboot : non vu.

## Chantiers ouverts

- Blocage black iron **réparé** (01/01) : pain sur l'autel de sang ; ligne recochée, CPU 8184 et 8189 ouverts aux requesters. `livingwood_log` coincé 52 min le même jour : cause non cherchée.


## Fiches de zone

| Fiche | Contenu | Emprise |
|---|---|---|
| `zones/ile.md` | terminal, lit, portails, tonneau, Botania | x8177-8212 z8174-8213 |
| `zones/arrivee.md` | réception des Void Miners | x8200-8215 z8127-8165 |
| `zones/ferme.md` | Botany Pots | x8175-8190 z8127-8165 |
| `zones/gravier.md` | crusher, tamis, pierre, obsidienne | x8200-8215 z8085-8123 |
| `zones/netherrack.md` | 2 tamis à uranium (chunk forcé) | x8216-8238 z8086-8090 |
| `zones/coeur-ae2.md` | stockage, CPU, matrice, requesters | x8175-8190 z8085-8123 |
| `zones/blackstone.md` | 4 extrudeurs ignés, toggle | x8216-8230 z8115-8119 |
| `zones/fonte.md` | minerais, four à cristal | x8200-8215 z8043-8081 |
| `zones/chimie.md` | infuseurs, fluix, empowerer, pression, HDPE, sodium | x8175-8190 z8043-8081 |
| `zones/empowerer.md` | Mechanical Empowerer (`element_ingot`) | x8150-8159 z8076-8081 |
| `zones/mobs.md` | 8 chaînes HNN | x8200-8215 z8001-8017 |
| `zones/foregoing.md` | latex, plastique, chambre de dissolution | x8160-8174 z8043-8059 |
| `zones/goo.md` | ferme de goo (ferricore, celestigem) | x8163-8174 z8062-8079 |
| `zones/magie.md` | Blood Magic, usine Botania | x8159-8190 z7976-7999 |
| `zones/crafts.md` | crafters 5×5 et 7×7, PackagedAuto | x8176-8189 z7949-7954 |
| `zones/nucleaire.md` | 2 réacteurs (le grand en marche), pont d'accès | x8264-8281 z7872-7894 |
| `zones/dimensions.md` | mineur T6 (Nether), panneaux (mining), End | hors base |

Avenue x8191-8199, sol y67, câbles y66 (principal x8194). Maquette (0, 0) = x8195 z8146.
