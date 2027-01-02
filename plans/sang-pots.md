# Lot : moderniser l'autel de sang (runes de sacrifice) et la ferme (pots ultra)

Écrit par la session d'étude le 02/01/2027 (lu : scripts, jars, configs, `pi_recipes` ; **rien posé ni contrôlé en jeu**). Quartiers : Magie (autel, déjà là) et Ferme (pots, déjà là). Fiches à lire : `zones/magie.md`, `zones/ferme.md`.
Ne dépend ni de l'antimatière ni d'une décision du joueur. Deux morceaux indépendants : **A (autel) d'abord**, B ensuite. Le 2e Virtual Sacrificer est posé par le joueur : ne pas y toucher.

## Relevés en jeu avant tout (si un point contredit le plan : s'arrêter et noter)

1. `pi_blocks` autel x8163-8171 y67-69 z7985-7993 : type de chacun des 28 emplacements de runes (8 y68, 20 y67), nombre de Virtual Sacrificers. **Déjà des runes de sacrifice** : ne compléter que les autres.
2. Vide sous chaque rune y67 ? (aimant allumé, ne jamais se tenir sur la case ouverte).
3. ME : `blankrune`, `blankslate`, `reinforcedslate`, orbes (`weakbloodorb`, `apprenticebloodorb`, `magicianbloodorb`), `gold_ingot`, `stone`, `hopper`, `diamond_block`, `nether_star` (garder 6).
4. Ferme : nombre exact de pots élite par rangée (z8134, z8137, z8140), terre et graine de chacun ; `pi_recipes get` du pot ultra et du pot élite.
5. Stocks à noter (début et +5 min) : `nether_essence`, `fire/air/water/dirt/earth_essence`, `netherrack`, `compressed_slate`.

## Choix du lot (gain réel)

| Candidat | Gain | Verdict |
|---|---|---|
| **Runes de sacrifice sur l'autel** | LP ×3,8 (32 → 122 LP/s ; 243 avec 2 sacrificers, calculé) ; goulot mesuré (black iron, ardoises) | **A** |
| **Pots élite → ultra** | ×2,25 par pot (vitesse 3 × rendement 3 contre 2 × 2) ; 1 nether star + 2 blocs de diamant | **B** |
| Rock gen augment 3 | blackstone 7,9 → ~16/s, mais le seuil 4 096 est tenu | plus tard |
| HNN Ultimate Sim/Fab (extrahnn v1) | sim 250 ticks ; stocks de butin tenus par leurs seuils | plus tard |
| Water Condenser T3, Fire Attuned T2 | eau et lave déjà suffisantes ; T2 feu demande du neutron | non |
| Tamis T4, Crusher T3, Empowerer T2 | bloc crimson dragonstone ou blocs d'Infinity 4 | hors portée |
| Time in a Bottle | accélère, mais à la main | non (pas une usine) |

## Comparaison

### LP du Blood Altar

| Voie | Débit | Coût et énergie | Entrées automatiques ? | Sans geste ? | Source |
|---|---|---|---|---|---|
| 28 runes de sacrifice | 32 → 122 LP/s par autel à 1 sacrificer (+10 % par rune) | 28 ardoises renforcées (56 000 LP), 56 or, pierre, orbe ; 0 FE de plus | oui après patrons | oui | `VSBlockEntity.tick`, recette `blood_rune_sacrifice` |
| 2e sacrificer dragon (joueur) | ×2 (64 LP/s) ; se cumule : 243 | 75k FE/t, `end_prediction` | oui | oui | `zones/magie.md` |
| Sacrificer wither | 300 LP contre 180 : ×1,7 | 1,5 M FE/t, plus que la marge | oui | oui | `recherches.md` |
| Runes de vitesse | 0 : consommation 1 800 LP/s (compressed_slate) très au-dessus de l'apport | sucre, pierre | oui | oui | `BloodAltar` |
| Autel T4 (+28 runes) | jusqu'à ×6,6 | weak blood shards (ARC, 20 %) | non | non | plus tard |

**Retenue** : 28 runes de sacrifice. Compressed slate : 4 min 41 → ~1 min 15 (37 s à 2 sacrificers). **Plus tard** : autel T4.
**Runes de vitesse** : aucune ne manque pour le compressed_slate. Avec 2 sacrificers, seules les ardoises vierges (200 LP/s) et renforcées (100 LP/s) plafonneraient sous l'apport ; non prévues.

### Essences (pots)

| Voie | Débit par pot (nether, mesuré 2,4/min en élite) | Coût | Sans geste ? | Source |
|---|---|---|---|---|
| Pot ultra à entonnoir | ~5,4/min (calculé) ; élémentaires 2,9 → 6,5 | 1 nether star, 2 blocs de diamant, pot élite | oui | `botanypotstiers-common.toml` |
| Plus de pots élite (lot sud) | 2,4/min, place et câblage de tiroirs en plus | pots | oui | `zones/ferme.md` |
| Sol supremium farmland | +13 à +18 % (1,30 contre 1,15 / 1,10) | essences | oui | config |
| Essenceforge T1 | 64/20 s | ether gas, multibloc | non prêt | `progression.md` |
| Poudre d'os | +400 à 550 de croissance par clic | — | non | jar |

**Retenue** : pot ultra à entonnoir, sur place. **Plus tard** : sols supremium, puis Essenceforge.

## Usine

| Étape | Machine et position | Entrée amenée par | Sortie rangée par | Arrêt au seuil |
|---|---|---|---|---|
| Ardoise vierge | autel 8167,69,7989, fournisseur 8166 (`stone`) | patron en place | import 8168 | à la commande |
| Ardoise renforcée | même autel : **patron neuf** `blankslate` → `reinforcedslate` dans le fournisseur 8166 | ME | import 8168 : **ajouter `reinforcedslate` au filtre** | à la commande |
| Rune vierge (si besoin) | Assembler Matrix (7 pierres, 1 ardoise vierge, orbe) | ME | ME | à la commande |
| Rune de sacrifice | Assembler Matrix (recette `bloodmagic:blood_rune_sacrifice` : 4 pierres, 1 renforcée, 2 or, 1 rune vierge, orbe) | ME | ME | à la commande |
| Pot ultra | Assembler Matrix (star + 2 blocs diamant + pot élite à entonnoir) | ME | ME | à la commande |
| Essences | pots → tiroirs → storage bus 8190,68,8140 (en place) | seuls | seuls | tiroir plein |

- Orbe : supposé **conservé** par le craft (à vérifier au premier : un patron qui le rend). S'il est consommé, ajouter le patron d'orbe à l'autel (`redstone_block` → apprentice, 5 000 LP) et le filtre d'import.
- Commande de contrôle : **1 `bloodmagic:sacrificerune`** (stocks de `reinforcedslate` à 0) puis **1 pot ultra à entonnoir** commandés au ME, arrivés sans geste ; ensuite `compressed_slate` chronométré, et essences sur 5 min.
- Gestes manuels restants : poser runes et pots, remettre terre et graine (pose). Aucun en production.

## Emplacement

- Case de la maquette : Magie (autel existant, emprise inchangée) et Ferme module 0 (pots existants, mêmes cases). Aucun bloc hors emprise.
- Agrandissement : autel T4 autour du T3 (28 runes de plus, place à contrôler) ; Ferme : lot sud z8151-8164 en ultra, second contrôleur de tiroirs. Les nouveaux patrons restent dans la matrice.
- À démonter et nettoyer : les runes remplacées et les pots élite (retour au ME, les élites servent d'ingrédient aux ultras) ; aucun support provisoire laissé.

## Pose

1. **Autel** : autel vide et fournisseur sans commande en cours (retirer l'objet perd la progression). Remplacer **une rune à la fois**, en commençant par y68 (les 8 visibles) : casser au pic, reposer aussitôt. Ne jamais viser l'autel en mangeant ; jamais de dague. Après les premières runes le débit monte, les suivantes vont plus vite. Les runes vierges reprises servent d'ingrédient.
2. **Objets requis** : 28 `reinforcedslate` (56 000 LP, ~20 min), 56 `gold_ingot`, 112 pierres (celles du tag de la recette, lire `get`), 28 runes vierges (reprises + quelques-unes d'avance). Pots : ~26 × (1 `nether_star`, 2 `diamond_block`) ; stock lu le 27/12 : 256 stars. Wither au seuil 256 : il recharge seul.
3. **Pots, ordre** : les 3 nether, puis feu, air, eau, terre, `earth` ; les cultures de bois, blé et fleurs seulement si les stars restent. Un pot à la fois : casser, vérifier terre et graine rendues, poser l'ultra **sur le même tiroir**, remettre terre puis graine, `pi_blocks`. Terre ou graine absente au retour : s'arrêter.
4. **Fini quand** : commandes de contrôle réussies, 28 runes relues, nombre de pots ultra relu, aucun objet au sol, sol refermé ; `zones/magie.md` (runes, LP/s mesuré) et `zones/ferme.md` (pots, débit) à jour.

## Lots suivants (dix lignes)

1. Finir E3 du SPS puis poser le mineur T7 (attend l'antimatière).
2. Autel T4 : 28 runes de plus (ARC pour les weak blood shards à étudier).
3. Sols supremium et lot sud de la ferme en pots ultra.
4. Essenceforge T1 (ether gas : wither et piglich prêts à vérifier).
5. Black iron en série pour l'Infinity 1 (requester, débit mesuré après A).
6. Plastique PNC et neutronium (chaînes Infinity 1).
7. Filière crimson dragonstone à étudier (~139 terrasteel par gemme) : tamis T4, crusher T3.
8. HNN Ultimate (extrahnn v1) pour le modèle le plus lent.
9. Rock gen augment 3 si la blackstone passe sous son seuil.
10. Marche de loin à juger : crusher T2, latex, eau, LP, mana, uranium.

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- Fait et vérifié (02/01) : **B fini**, 26 pots ultra, pot commandé au ME sans geste.
- Commande de contrôle : pot ultra en moins de 90 s ; `sacrificerune` non faite.
- Écarts au plan : **A abandonné, autel remis comme avant** (blankslate commandée : 4 → 5). Emitter `reinforcedslate`/factice + carte de fabrication + carte redstone sur l'import : le bus a repris la `blankslate` pendant le craft factice ; au repos les deux modes essayés ne correspondaient pas à un emitter éteint (cause non trouvée). Sans import actif, l'autel monte l'ardoise de palier (renforcée puis imprégnée).
- Non vérifié : LP/s, état réel de l'emitter, débit des pots (tiroirs pleins). Reste voie : 2e petit autel réservé, ou comprendre l'emitter.
