# Lot : runes de sacrifice sur l'autel, et essences consommées

Écrit par la session d'étude le 02/01/2027 (lu : scripts du pack, jars AE2 et Blood Magic, fiches ; **jeu non touché**). Quartiers : Magie (autel) et Ferme module 0. Fiches : `zones/magie.md`, `zones/ferme.md`, `zones/coeur-ae2.md`. Remplace le morceau A de `plans/sang-pots.md` (B est fini).
A (autel) d'abord, B ensuite, indépendants. Ne dépend ni de l'antimatière ni du joueur. Le 2e Virtual Sacrificer est au joueur : ne pas y toucher.

## Pourquoi l'essai précédent a échoué (code AE2 15.4.12 lu)

- Le bus reprend `blankslate` parce qu'elle est dans son filtre : l'autel ne la garde jamais assez pour la renforcer.
- Level emitter avec carte de fabrication : signal = `ICraftingService.isRequesting(objet réglé)`, donc seulement pendant qu'un CPU **attend** cet objet. Avec un patron à sortie factice (épée), le CPU attend l'épée, pas la `reinforcedslate` : signal éteint, bus resté actif. Le réglage « craft via redstone » sur OUI sert à autre chose (il déclare l'objet « fabricable par redstone »).
- Déduit du code, non testé : l'état au repos relevé par l'étape reste inexpliqué.

## Comparaison : obtenir `reinforcedslate` sans geste

| Voie | Principe | Débit (32 LP/s) | Matériel | Sans geste ? | Source |
|---|---|---|---|---|---|
| **1. `blankslate` par la compressed slate** | l'autel ne sort plus jamais de `blankslate` : il fait `compressium:stone_1` → `compressed_slate` (9 000 LP), la matrice fait 1 → 9 `blankslate`, et `stone` → `reinforcedslate` monte seul | 3 000 LP par renforcée (~94 s) ; vierge 1 000 LP, comme aujourd'hui | 0 bloc, 3 patrons | oui, sans redstone | `slate.json`, `altar/reinforcedslate.json`, `kubejs_materials.js:400-401` |
| 2. Emitter + carte de fabrication, corrigé | patron réel `blankslate` → `reinforcedslate`, bus « actif sans signal » | pareil | emitter, 2 cartes | oui en théorie ; course possible à la poussée du patron | `StorageLevelEmitterPart` |
| 3. 2e petit autel pour les vierges | un autel par ardoise | pareil, mais LP partagée ou 2e sacrificer | autel, sacrificer, flux, fournisseur, bus | oui | `zones/magie.md` |
| 4. Emitter de stock | bus `blankslate` coupé tant que `reinforcedslate` < seuil | bloque toute commande de vierges pendant ce temps | emitter, carte | non fiable | — |

**Retenue : voie 1.** Même coût en LP, aucun bloc, aucun signal. **Plus tard** : autel T4 (autre lot). Écartés : recettes `sacrificerune` → `reinforcedslate` (circulaire) ; filtre changé à la main (geste).

## Comparaison : les essences (12 pots ultra d'essences sur les 26)

Feu, air, eau, `earth` : 2 pots chacun ; `dirt` : 1 ; nether : 3. Ultra calculé : élémentaires ~6,5/min, nether ~5,4/min par pot.

| Voie | Effet | Limite | Sans geste ? | Source |
|---|---|---|---|---|
| **1. Consommer par requester** (lingots d'élément, netherrack, argile) | 40 essences → 1 lingot qui servira (Empowerer en place) ; 400 000 FE par lingot | seuil du requester, puis tiroir plein | oui | `zones/empowerer.md` |
| 2. Agrandir les tiroirs (cuivre ×8 → 4 096) | plus de tampon | rien de consommé | oui | jar Functional Storage |
| 3. Trop-plein vers les cellules ME (bus d'import + emitter) | stock sans transformation | 6 types, bus et seuils à poser | oui | AE2 |
| 4. Void upgrade | pots toujours actifs | surplus détruit, aucun gain | oui | `void_upgrade.json` |
| 5. Recompression en paliers | aucune pour les essences d'élément (seul `tier1_super_essence`, qui demande aussi glace, ardoise, pierre, bois, absentes) | 4 pots de plus | non prêt | `tier1_super_essence.js` |

**Retenue : voie 1.** Tiroir plein = arrêt du pot (il garde ses essences, rien au sol : testé). **Plus tard** : voie 2 si un gros lot d'essences est demandé, puis super essence et Essenceforge.

## Usine

| Étape | Machine et position | Entrée amenée par | Sortie rangée par | Arrêt au seuil |
|---|---|---|---|---|
| `compressium:stone_1` | matrice (9 `stone`) ; patron existant à vérifier | ME | ME | à la commande |
| Compressed slate | autel 8167,69,7989 ; **patron neuf** `stone_1` → `compressed_slate` dans le fournisseur 8166,69,7989 | fournisseur | import 8168,69,7989 | à la commande |
| Ardoise vierge | matrice : **patron neuf** 1 `compressed_slate` → 9 `blankslate` | ME | ME | à la commande |
| Ardoise renforcée | même autel ; **patron neuf** `minecraft:stone` → `reinforcedslate` | fournisseur | import 8168 | à la commande |
| Rune vierge | matrice : 7 `stone` + 1 `blankslate` + orbe T1 | ME | ME | à la commande |
| Rune de sacrifice | matrice : 4 `stone`, 1 renforcée, 2 lingots d'or, 1 rune vierge, orbe T2 | ME | ME | à la commande |
| Filtre du bus 8168 | `compressed_slate`, `reinforcedslate`, `infusedslate` (sécurité si l'autel dépasse) ; **sans `blankslate`** | — | — | — |
| Essences | pots → tiroirs → storage bus 8190,68,8140 (en place) | seuls | seuls | tiroir plein |
| Lingots d'élément | Empowerer (en place) ; 4 lignes du requester 4 (8190,71,8093) : `fire_ingot`, `air_ingot`, `water_ingot`, `earth_ingot` (`kubejs:`), stock 128, lot 8 | patrons en place | ME | 128 |
| Netherrack | ligne existante du requester 2 : 384 → 2 048 | — | — | 2 048 |
| Argile | ligne neuve `minecraft:clay_ball` 1 024, lot 48 | patron en place | ME | 1 024 |

Lot 8 = 320 essences, sous les 512 d'un tiroir. Les orbes restent dans la grille (`getCraftingRemainingItem`, lu) : 1 apprentice et 1 weak au ME suffisent.

- Commande de contrôle : `reinforcedslate` et `blankslate` à 0 au ME, commander **1 `bloodmagic:sacrificerune`** puis **1 `kubejs:compressed_slate`** : les deux arrivent sans geste.
- Contrôle B : les lignes du requester remplissent seules les lingots ; une essence baisse dans son tiroir puis remonte ; stocks d'essences et de lingots relevés au début et à +5 min.
- Gestes manuels restants : poser les 28 runes (une fois). Aucun en production.

## Emplacement

- Case de la maquette : Magie (autel existant) et Ferme module 0 (pots existants). **Aucun bloc neuf**, emprise inchangée.
- Agrandissement : autel T4 autour du T3 (place à contrôler alors) ; lignes libres du requester 4 ; nouveaux patrons dans la matrice ; tiroirs améliorables sur place.
- À démonter et nettoyer : patron factice `blankslate` → épée (fournisseur 8166 **et** matrice) ; patron `stone` → `blankslate` du fournisseur ; patron matrice 9 `blankslate` → `compressed_slate` (sinon boucle) ; patron `blankslate` → `reinforcedslate` s'il reste ; restes de l'essai : emitter, câble, ancre, carte de fabrication et carte redstone du bus 8168 (rendus au ME) ; runes remplacées au ME.

## Pose

1. **Relevés** (un écart avec le plan : s'arrêter et noter) : contenu du fournisseur 8166 ; filtre et cartes du bus 8168 ; présence d'un emitter ; les 28 emplacements de runes (8 y68, 20 y67) et le vide dessous ; au ME `blankslate`, `compressed_slate`, `blankrune`, `reinforcedslate`, orbes, or, pierre, `stone_1` et son patron ; tiroirs d'essences (quantités) ; lignes des requesters.
2. **Patrons et filtre** : autel vide, aucune commande en cours. Retirer les anciens, poser les neufs, régler le filtre (retirer `blankslate` en dernier). Patron à sortie pas encore craftable : voir `recherches.md`, puis **remettre la vraie sortie**. Aucune ligne de requester ne doit attendre des `blankslate` sans qu'il y ait de `stone_1`.
3. **Contrôle A** sur 1 `compressed_slate` puis 1 `reinforcedslate` avant la série.
4. **Runes par lots de 8, 10, 10** (le débit monte à chaque lot) : commander, poser une rune à la fois en commençant par y68, les vierges reprises servent au lot suivant. Coût : 28 renforcées = 84 000 LP, ~30 à 45 min (calculé). La commande tient un CPU. Casser au pic, reposer aussitôt ; aimant allumé ; ne pas manger en visant l'autel ; jamais de dague.
5. **Essences** : régler les requesters, vérifier une commande de lingots.
6. **Retour arrière** : remettre les deux anciens patrons et `blankslate` dans le filtre.
7. **Fini quand** : contrôles A et B réussis, 28 runes relues, LP/s mesuré (attendu ~122), restes démontés, `zones/magie.md`, `zones/ferme.md`, `zones/coeur-ae2.md` et `recherches.md` à jour.

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- **Pas fini, arrêté par le joueur (02/01).** Vu : les 28 runes sont vierges ; patrons et filtre du bus changés (`zones/magie.md`) ; les 4 lingots d'élément sortent d'une commande sans geste (1 de chaque).
- Commande de contrôle, durée mesurée : non faite.
- Écarts au plan : pas d'orbe d'apprenti au ME, l'orbe de magicien convient (`orb_tier` 2, recette lue) ; patron à l'épée déjà parti ; autel bien plus rapide que 32 LP/s avec sa réserve pleine (une pierre posée est montée jusqu'à l'infusée en moins de 2 à 3 min).
- Reste : 1 ardoise renforcée (filtre sans `infusedslate`, poser 1 pierre à la main, la reprendre main vide avant qu'elle devienne infusée) ; patron `stone`→`reinforcedslate` (fournisseur 8166) ; patron matrice rune de sacrifice ; `reinforcedslate` au filtre ; contrôle A ; pose des 28 runes ; essences (4 lignes du requester 4, netherrack 2 048, argile 1 024) ; contrôle B.
- Non vérifié : `compressed_slate` et `blankslate` par les nouveaux patrons (jamais commandés) ; `blankrune` jamais fabriquée.
