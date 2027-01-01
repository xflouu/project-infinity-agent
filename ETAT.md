# État actuel

Vu le 01/01/2027.

## Où on en est

- **Étape du plan** : étape 4 pour les mineurs (T6), étape 3 pour le tamis (T3) et 2 pour le crusher (T2). Paliers : `progression.md`.
- Finis : Fonte, Chimie, Blackstone, HDPE, sang, alliage, T6, M4c (`zones/empowerer.md`), mana/terrasteel (01/01, ~1 140 mana/s)
- **Prochains lots** (de vraies usines ; étude d'abord) :
  - Tour des anciennes usines : lots 1 à 3 finis. Ensuite : 4 mobs (chambre enderman, poule HNN pour `rune_air`).
- **Mineur T7** (`plans/mineur-t7.md`, décidé 27/12) : il remplace le T6 dès que possible ; antimatière oui (SPS à sa place sur la maquette).
  - **M5b fini** : `dragonstone_block` au ME sans geste. Restes (`zones/magie.md`) : patron `rune_air` (plume), apothicaire 1 à 1, arrêt bassin C plein à revoir, tenue du portail après redémarrage.
  - Chunks cœur AE2 et câble x8194 forcés (`plans/chunks.md`).
  - Mineur à uranium : `zones/arrivee.md`, arrêt à 16 000 lingots.
  - **T7** : M1 à M5 finis, **reste M6 et M7**. Cobalt automatique (`zones/netherrack.md`, arrêt à 64 vu). Netherrack renouvelée (01/01, `zones/ferme.md`). **Antimatière** : S1, S2, S4, S5, S6 finis ; S3 à refaire (radiation). M6 : voir plus bas.
  - **Agrandir tout goulot sans redemander** (joueur, 27/12).
- **Alliage thermonucléaire : fini** (01/01), commande lancée de la base sans geste (`zones/chimie.md`, `zones/nucleaire.md`). 19 blocs au ME. Petit réacteur « Active » sans combustible.
- **Tamis n° 1** (01/01) : bus 8204,69,8085 = poussière + sable, arrêt par seuils testé (`zones/gravier.md`). Certus, soufre, fluorite reviennent seuls. Tamis n° 2 sous 64.

## M6 bloqué (01/01) : la radiation est active sur le serveur

- Les QE refusent les déchets : pas de polonium, le SNA en mining dimension est inutile. Le réservoir basique refuse aussi le combustible usé. Détail `zones/nucleaire.md`.
- Réacteur arrêté, 0 % dégâts, déchets à 44 % (coupure du programme à 80 %).
- Palier 8 tenu 10 min ; au-delà de ~12 mB/t la demande électrique manque (personnage au réacteur).
- 10 pastilles de plutonium au ME ; patron et ligne (décochée) faits, pas encore automatiques.

## Chiffres

| Quoi | Valeur | Source |
|---|---|---|
| Production d'énergie | ~2 411 000 FE/t | calculé : 2 caerium + 7 azurine + 2 sp_6 (chacun lu) |
| Demande | 1 036 001 FE/t (reçu 1 036 002) avec le T6 | lu au contrôleur de flux (11 plugs, 30 points) |
| Mineur T6 | 634 989 FE/t, 500 ticks, ×512 ; ~1 720 objets/min | lu / mesuré |
| Tamis T3 / crusher T2 / pierre / mana | 80 / 160 graviers/s / 60 pierres/s / 1 140 mana/s | mesuré |
| Stocks | diamant 49 900, osmium 64 761, caerium 9 150, azurine 5 696, redstone 10 041, obsidienne 5 008, plomb 66 075 (`thermal:`) | lu au ME |

## Décisions qui attendent le joueur

**SNA** : le poser près du réacteur, en Overworld, relié par tube (il ne marche que de jour, ciel libre) ? Il était voulu en mining dimension, impossible sans QE. Autre effet : casser ou faire fondre une cuve à déchets contamine.

1. **Décidé le 27/12 : activer « Chunk Loading » (Flux Networks) dès que c'est nécessaire**, sans redemander. Une usine finie doit marcher joueur loin. Liste à activer : `plans/chunks.md`.
2. **Décidé le 27/12** : grand réacteur alimenté par le ME, par paliers jusqu'à 52 mB/t, arrêts testés à vide d'abord (`plans/antimatiere.md`). Eau : Water Condenser T1 puis T2.


## Réserves à ne pas dépenser

- 6 nether stars (256 au ME le 27/12), 4 `dragon_heart`, 4 composants 64k (joueur).

## À vérifier en jeu

- Place au ME : ~325 000 octets libres (27/12). Patrons `256k` (composant et cellule) mis par le joueur : s'en servir quand la place manque, sans prendre les 4 composants 64k réservés.
- Marche de loin (01/01) : mineur T6, cobalt, tamis T3 n° 2, wither, pots vus ; latex, eau, LP, mana, condenseur, mineur à uranium non jugés.
- Crusher T2 de loin : non testé.

## Chantiers ouverts

- Patrons non faits : ports fluide/énergie normaux.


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
| `zones/crafts.md` | crafter 5×5 et linker | x8176-8189 z7949-7954 |
| `zones/nucleaire.md` | 2 réacteurs (vides), pont d'accès | x8264-8281 z7872-7894 |
| `zones/dimensions.md` | mineur T6 (Nether), panneaux (mining), End | hors base |

Avenue x8191-8199, sol y67, câbles y66 (principal x8194). Maquette (0, 0) = x8195 z8146.
