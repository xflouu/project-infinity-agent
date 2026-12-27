# État actuel

Contrôlé en jeu le 27/12. 6 000 caractères au plus.

## Où on en est

- **Étape du plan** : étape 4 pour les mineurs (T6), étape 3 pour le tamis (T3) et 2 pour le crusher (T2). Paliers : `progression.md`.
- Fonte, Chimie, Blackstone, HDPE, sang, alliage, T6 : finis.
- **Prochains lots** (joueur, 26/12 : de vraies usines, plus de quantités faites à la main), chacun avec une session d'étude d'abord :
  - Alliage thermonucléaire refait seul (`zones/chimie.md`), tenue `hazmat_*` avant tout nucléaire, tour des anciennes usines.
- **Pause demandée par le joueur le 27/12**, après la session du M4b. Reprise : fin du M4b (~25 patrons, commencer par `ae2:blank_pattern`, 8 vierges).
- **Mineur T7** (`plans/mineur-t7.md`, décidé 27/12) : il remplace le T6 dès que possible ; antimatière oui (SPS à sa place sur la maquette). Herbe courte : 12 au ME, pour l'émeraldique.
  - **Black iron fini** (27/12) : 106 au ME + 2 `advanced_table`.
  - **Antimatière M1, M2 finis**. Mineur à uranium : `zones/arrivee.md`, arrêt à 16 000 lingots.
  - **Finis le 27/12** : latex et plastique, Water Condenser T1, T7 M1 à M3, antimatière S2, antimatière S1 (3 `wired_modem` au ME, lus). **En cours : T7 M4** : les 4 essences montent ; cobalt automatique (`zones/netherrack.md`, arrêt à 64 pas encore vu) ; **reste : pièces de l'Empowerer** (fin de M4b, `plans/mineur-t7.md`), M4c, S3 à S5.
  - **Agrandir tout goulot sans redemander** (joueur, 27/12).
- **Réacteur** : éteint, sans combustible, ~100 °C au dernier relevé (pas de dose au-dessus de 50 °C). Sodium par entangloporteurs (`zones/nucleaire.md`). Combustible au ME (arrêt à 2 000 B), à ne jamais relier.
- **Chambre de pression** autonome (27/12, `zones/chimie.md`) : manomètre + bus à pelles en bois, 4,05 bar. Ne pas retirer les `volume_upgrade`, ne pas y remettre de charbon. Levier retiré.
- **Jetpack** : moteur sur OFF ; à rallumer (l'agent ne peut pas).
- **Écho** : refait par le tamis n° 2 sous 64 (`zones/gravier.md`) ; l'azure silver (3 020) monte à chaque fois.
- **Restes** : 6 blocs d'alliage au ME ; sodium surchauffé non relu après la 8e commande.
- **Tamis** : bus 8204,69,8085 = poussière seule, arrêt vu à 10 056. Plus de bus de sable : en refaire un avant de manquer de certus (32 388).

## Chiffres

| Quoi | Valeur | Source |
|---|---|---|
| Production d'énergie | ~2 411 000 FE/t | calculé : 2 caerium + 7 azurine + 2 sp_6 (chacun lu) |
| Demande | 1 036 001 FE/t (reçu 1 036 002) avec le T6 | lu au contrôleur de flux (11 plugs, 30 points) |
| Mineur T6 | 634 989 FE/t, 500 ticks, ×512 ; ~1 720 objets/min | lu / mesuré |
| Tamis T3 / crusher T2 / pierre | 80 / 160 graviers/s / 60 pierres/s | mesuré |
| Stocks | diamant 49 900, osmium 64 761, caerium 9 150, azurine 5 696, redstone 10 041, obsidienne 5 008, plomb 66 075 (`thermal:`) | lu au ME |

## Décisions qui attendent le joueur

1. **Décidé le 27/12 : activer « Chunk Loading » (Flux Networks) dès que c'est nécessaire**, sans redemander. Une usine finie doit marcher joueur loin. Liste à activer : `plans/chunks.md`.
2. **Décidé le 27/12** : grand réacteur alimenté par le ME, par paliers jusqu'à 52 mB/t, arrêts testés à vide d'abord (`plans/antimatiere.md`). Eau : Water Condenser T1 puis T2.
3. **Petit réacteur** (x8256-8271 z7872-7887) : à forcer quand on refait du sodium surchauffé (couvert par 1), sans combustible entre deux doses.


## Réserves à ne pas dépenser

- 6 nether stars (256 au ME le 27/12), 4 `dragon_heart`, 4 composants 64k (joueur).

## À vérifier en jeu

- Place au ME : ~325 000 octets libres (27/12). Patrons `256k` (composant et cellule) mis par le joueur : s'en servir quand la place manque, sans prendre les 4 composants 64k réservés.
- Marche de loin : goo et latex vus ; blackstone, condenseur, fonte, mineur à uranium pas encore jugés (au seuil ou non lus).
- Le tamis T3 tourne-t-il de loin ? Le crusher T1, oui ; T2 non testé.
- Modes des 3 CPU.
- Osmium 64 817 pour un seuil de 30 000 : voulu ?

## Chantiers ouverts

- Pots élite : patrons manquants (terre cuite, brique, pot de fleurs, pot) ; 7 faits à la main le 27/12.
- 2 `advanced_table` au ME (commandées sans geste, 27/12) ; black iron 106.
- Patrons non faits : `cobblefordays` T1-T5, ports de sortie fluide/énergie normal.
- Façades de la chaîne wither : 14 à poser, 5 au ME, pas de patron d'ancre.

- Façades Blast Chiller à vérifier.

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
| `zones/mobs.md` | 8 chaînes HNN | x8200-8215 z8001-8017 |
| `zones/foregoing.md` | latex, plastique, chambre de dissolution | x8160-8174 z8043-8059 |
| `zones/goo.md` | ferme de goo (ferricore, celestigem) | x8163-8174 z8062-8079 |
| `zones/magie.md` | autel Blood Magic (palier 3) | x8159-8175 z7981-7997 |
| `zones/crafts.md` | crafter 5×5 et linker | x8176-8189 z7949-7954 |
| `zones/nucleaire.md` | réacteur à fission (vide), pont d'accès | x8264-8270 z7876-7894 |
| `zones/dimensions.md` | mineur T6 (Nether), panneaux (mining), End | hors base |

Avenue x8191-8199. Sol y67, câbles y66, câble principal x8194. Origine de la maquette : (0, 0) = x8195 z8146.
