# État actuel

Contrôlé en jeu le 26/12. **6 000 caractères au plus.** On remplace les lignes, on n'ajoute pas de journal. En cas d'écart, le jeu a raison.

## Où on en est

- **Étape du plan** : étape 4 pour les mineurs (T6), étape 3 pour le tamis (T3) et 2 pour le crusher (T2). Paliers : `progression.md`.
- **Lots Fonte, Chimie et Blackstone finis** (26/12).
- **Prochains lots** (joueur, 26/12 : de vraies usines, plus de quantités faites à la main), chacun avec une session d'étude d'abord :
  2. **Usine d'alliage thermonucléaire finie** (26/12 ; `zones/chimie.md`, `zones/netherrack.md`) : uranium refait seul (seuil 96). Sodium surchauffé produit seulement joueur près du réacteur ; dose quand il manquera.
  3. **Mineur T6, argile, membranes (arrêt à 128), tenue antiradiation : finis le 27/12.** `caerium_miner` en ≤ 13 s sans geste (il reste au ME, ne pas le poser). Les 4 `hazmat_*` sont au ME : à enfiler avant tout travail nucléaire.
  4. Tour des autres usines (gestes manuels, restes).
- **Mineur T7** (`plans/mineur-t7.md`, décidé 27/12) : il remplace le T6 dès que possible ; antimatière oui (SPS à sa place sur la maquette) ; black iron automatisé (`plans/black-iron.md`). **HDPE fini** (27/12, ~280/h, stock mini 256, `zones/chimie.md`). **En cours : sang** (`plans/black-iron.md` M4). **Ensuite** : uranium (`plans/antimatiere.md` M1), wyvern core, pression. **Agrandir tout goulot sans redemander** (joueur, 27/12).
- **Réacteur** : éteint, sans combustible, ~100 °C au dernier relevé (pas de dose au-dessus de 50 °C). Sodium de la tour et sodium surchauffé passent par entangloporteurs (`zones/nucleaire.md`). ~495 mB de combustible au ME, à ne jamais relier.
- **Compresseur** : charbon par bus avec **levier 8178,68,8068 à laisser sur arrêt**.
- **Jetpack** : moteur passé sur OFF pendant le lot blackstone ; le rallumer (l'agent ne peut pas).
- **Restes** : 6 blocs d'alliage au ME (27/12) ; sodium surchauffé non relu après la 8e commande (avant : 4 500 mB au ME + 2 338 en chambre A).
- **Tamis** : le bus 8204,69,8085 n'exporte que la poussière ; arrêt redstone vérifié à 10 056. Le sable n'a plus de bus : en refaire un avant de manquer de certus (32 388 au ME).

## Chiffres

| Quoi | Valeur | Source |
|---|---|---|
| Production d'énergie | ~2 411 000 FE/t | calculé : 2 caerium + 7 azurine + 2 sp_6 (chacun lu) |
| Demande | 1 036 001 FE/t (reçu 1 036 002) avec le T6 | lu au contrôleur de flux (11 plugs, 30 points) |
| Mineur T6 | 634 989 FE/t, 500 ticks, ×512 ; ~1 720 objets/min | lu / mesuré |
| Tamis T3 / crusher T2 / pierre | 80 / 160 graviers/s / 60 pierres/s | mesuré |
| Stocks | diamant 49 900, osmium 64 761, caerium 9 150, azurine 5 696, redstone 10 041, obsidienne 5 008, plomb 66 075 (`thermal:`) | lu au ME |

## Décisions qui attendent le joueur

1. **Chunks à forcer** : x8208-8223 z8112-8127 (câble blackstone et crusher) ; x8192-8207 z8016-8031 (quartier Mobs) ; x8176-8191 z8064-8079 (pression, HDPE, tour de sodium), à confirmer ; x8176-8191 z7936-7967 (Crafts : le crafter 5×5 y est).
2. **Décidé le 27/12** : grand réacteur alimenté par le ME, par paliers jusqu'à 52 mB/t, arrêts testés à vide d'abord (`plans/antimatiere.md`). Eau : Water Condenser T1 puis T2.
3. **Chunk du réacteur** (x8256-8271 z7872-7887) : le forcer pour que le sodium surchauffé se fasse sans toi ? Le réacteur reste alors sans combustible entre deux doses.
4. **Décidé le 27/12** : sang amorcé à la dague, **90 000 LP au plus**, une seule fois.

## Réserves à ne pas dépenser

- 6 nether stars (256 au ME le 27/12), 4 `dragon_heart`, 4 composants 64k (joueur).

## À vérifier en jeu

- Blackstone : marche de loin non testée (chunk x8208-8223 z8112-8127 non forcé) ; débris 1 047 au ME, arrêt vu.
- Le tamis T3 tourne-t-il de loin ? Le crusher T1, oui ; T2 non testé.
- Modes des 3 CPU ; palier 2 de l'autel depuis son déplacement.
- Osmium 64 817 pour un seuil de 30 000 : voulu ?

## Chantiers ouverts

- `advanced_table` : chambre de pression à la main, donc pas de 2e crafter 5×5 sans geste. 6 ardoises de black iron + 12 lingots au ME.
- Patrons faits : flux point. Non faits, faute d'échantillons : `cobblefordays` T1-T5, ports de sortie de fluide et d'énergie normal.
- À démonter : tonneau à argile 8184,68,8044, son bus et son fournisseur (argile faite par les pots).
- Façades en briques de pierre de la chaîne wither : 14 à poser, 5 au ME, pas de patron d'ancre de câble.
- `end_prediction` : 5 067 au ME, +16 par simulation wither ou dragon, sans consommateur. Limité par les seuils, pas urgent.
- Façades du Blast Chiller (8206,68-71,8107) à vérifier.

## Fiches de zone

| Fiche | Contenu | Emprise |
|---|---|---|
| `zones/ile.md` | terminal, lit, portails, tonneau, Botania | x8177-8212 z8174-8213 |
| `zones/arrivee.md` | réception des Void Miners | x8200-8215 z8127-8165 |
| `zones/ferme.md` | Botany Pots | x8175-8190 z8127-8165 |
| `zones/gravier.md` | crusher, tamis, pierre, obsidienne | x8200-8215 z8085-8123 |
| `zones/netherrack.md` | 2 tamis à uranium (chunk non forcé) | x8216-8238 z8086-8090 |
| `zones/coeur-ae2.md` | stockage, CPU, matrice, requesters | x8175-8190 z8085-8123 |
| `zones/blackstone.md` | 4 extrudeurs ignés, toggle | x8216-8230 z8115-8119 |
| `zones/fonte.md` | minerais, four à cristal | x8200-8215 z8043-8081 |
| `zones/chimie.md` | infuseurs, fluix, empowerer, pression, HDPE, sodium | x8175-8190 z8043-8081 |
| `zones/mobs.md` | 8 chaînes HNN | x8200-8215 z8001-8017 |
| `zones/magie.md` | autel Blood Magic | x8159-8175 z7981-7997 |
| `zones/crafts.md` | crafter 5×5 et linker | x8176-8189 z7949-7954 |
| `zones/nucleaire.md` | réacteur à fission (vide), pont d'accès | x8264-8270 z7876-7894 |
| `zones/dimensions.md` | mineur T6 (Nether), panneaux (mining), End | hors base |

Avenue x8191-8199. Sol y67, câbles y66, câble principal x8194. Origine de la maquette : (0, 0) = x8195 z8146.
