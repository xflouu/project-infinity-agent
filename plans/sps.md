# Lot : SPS, antimatière, nucléosynthétiseur, `shining_alloy_block` (M7 du T7)

Écrit par la session d'étude le 01/01/2027. Remplace le M7 de `plans/antimatiere.md` (et ses 198 coques). Quartier `nucleaire`, « SPS » de la maquette. Fiches à lire : `zones/nucleaire.md`, `zones/chimie.md`, `plans/chunks.md`.

Recettes et débits : **lus dans le pack, la config et les sources Mekanism, ou calculés ; rien testé en jeu**.

## Comparaison

| Voie | Débit par machine | Coût et énergie | Entrées, déjà automatiques ? | Tourne sans geste ? | Source |
|---|---|---|---|---|---|
| **Coque** A. **60 coques de cadre + 3 ports + 123 `structural_glass` + 1 bobine** | — | **291 Po, 72 Pu, 288 HDPE** | oui (pastilles, HDPE) | oui | recettes, `SPSValidator` |
| Coque B. tout en coques (ancien plan) | — | 795 Po, 198 Pu ; ~3× plus long, **déborde le tonneau** (1 000 mB de combustible usé par pastille) | oui | oui | idem |
| **Antimatière** A. **SPS** | 1 mB pour 1 000 mB Po ; 400 MFE/mB ; bridé = plus lent | 22 M mB de déchets | Po : SNA | oui | `general.toml` |
| Antimatière B. Event Horizon | 4 000 Po → 5 mB | 2,14 G FE ; **exige déjà le nucléosynthétiseur** | non | oui | recettes mm |
| **Po** A. **2e SNA à la base** | ~560 mB de déchets/t le jour (plaine), 0 la nuit ; aucune carte | 0 FE | oui | oui | config, source |
| Po B. SNA en `jamd:mining` (midi permanent) | ~600 mB/t en continu | QE **refuse les déchets radioactifs** (prouvé) | non | non | `zones/nucleaire.md` |
| **Nuit** A. **le programme baisse le burn quand les déchets montent** | moyenne ~38 mB/t au palier 52 | une ligne de code | — | oui | calculé |
| Nuit B. tonneaux en tampon | 512 000 mB chacun | casser ou dériver un tube à déchets : contamination | — | oui | lu |
| Nuit C. palier fixe ≤ 24 | 24 mB/t | rien | — | oui, mais lent | calculé |

**Retenu** : A partout. **Plus tard** : Event Horizon (case réservée x8272-8278 z7906-7912).

## Usine

| Étape | Machine et position | Entrée amenée par | Sortie rangée par | Arrêt au seuil |
|---|---|---|---|---|
| Pastilles (coques) | chambres 8277 et 8279 (en place) | tube, requester 3 | ME | **Po 300, Pu 80** |
| Pièces SPS | matrice, patrons à poser | ME | ME | à la commande |
| Po gaz pour le SPS | **SNA 2** (~8280,71,7873, à contrôler) | derrière, sur le tube à déchets y71 z7874 | tube → port d'entrée du SPS | émetteur antimatière → redstone sur SNA 2 (**à vérifier**) |
| SPS | x8264-8270 y68-74 z7906-7912 | tube Po ; flux point (limite 2 200 000) | port « sortie » → interface ME → cellule chimique | émetteur antimatière |
| Pastille d'antimatière | cristalliseur chimique, près de la ligne thermo | ME | ME | à la commande |
| `enriched_thermonuclear`, `molten_thermonuclear`, bloc thermo | ligne x8181-8184 z8051 (en place ; ce qu'elle a en patrons : **à vérifier au `dry`**) | ME | ME | à la commande |
| `enriched_shining` | nucléosynthétiseur, à l'est de x8184 z8051 (libre : à contrôler) | fournisseur : enrichie + antimatière | ME | à la commande |
| `shining_alloy_block` | usine d'infusion (celle du thermo ou une voisine) : bloc thermo + 1 440 shining (36 enrichies) | ME | ME | à la commande |

- Commande de contrôle (lot) : **6 `kubejs:shining_alloy_block`**, sans geste.
- Gestes manuels restants : pose des blocs, configurateur sur les ports, saisie du programme et réarmement au bouton (voulu, après tout redémarrage).

## Emplacement

- Case de la maquette : `nucleaire`, module 0, lot sud, « SPS » = x8264-8270 z7906-7912 (au sud du pont ; au-dessus du vide, **à contrôler**).
- Agrandissement : 2e bobine derrière un 2e port (jusqu'à 800 MFE/t) sans démonter ; Event Horizon à côté ; 3e SNA sur le même tube.
- À démonter et nettoyer : rien.

## Étapes

| # | Contenu | Brûle ? | Fini quand |
|---|---|---|---|
| **E1** | programme, seuils, patrons et pièces du SPS | oui | 72 `mekanism:sps_casing` consommés en 3 ports + 60 coques au ME, verre, bobine |
| E2 | plancher, SPS, SNA 2, tube, énergie, sortie, chunk ; palier 52 | oui | antimatière qui monte au ME, mesurée sur 5 min, sans geste |
| E3 | cristalliseur, nucléosynthétiseur, patrons shining | oui | 6 `shining_alloy_block` commandés, reçus sans geste |

**Chiffres** (calculés) : E1 = 3,63 M mB de déchets (~4 h à 15 mB/t, plus si la nuit ; SNA de jour seulement). E2-E3 = 2 216 mB d'antimatière (216 pour 6 blocs, 2 000 pour le nucléosynthétiseur) = 22 M mB de déchets, **~8 h à 38 mB/t de moyenne**. Énergie : SPS 400 000 FE/t par mB de Po/t (~1,5 M en moyenne) + base 1,04 M, face à 2,41 M de panneaux et 51 400 FE/t par mB/t de turbine (priorité 100) : aucun panneau à ajouter.

Matières d'E3 (à lire au ME dès E1) : 216 `enriched_thermonuclear` = 216 `enriched_radiance` + ~26 000 mB de `molten_thermonuclear` (**~108 lingots de netherite**, ~54 000 mB de `shs`) + lave ; 6 blocs thermo.

## Pose : E1 (détail)

**Tenue `hazmat_*` vérifiée avant d'aller au réacteur. Ne casser aucun tube, chambre ni tonneau.**

1. **Relever** : `pellet_polonium`, `pellet_plutonium`, HDPE, acier, netherite (lingots et blocs), `enriched_radiance`, mB du tonneau 8278,68,7875 (512 000 au plus), état du réacteur (actif, palier, déchets).
2. **Requester 3** : Po 300 par 16, Pu 80 par 16 (avant tout : à 800 / 200 le tonneau se remplit, et le Pu prend les 10 mB/t de la centrifugeuse).
3. **Programme** (`startup.lua`, ordinateur 8281,70,7879 ; 110 caractères par saisie au plus). Dans `marche`, remplacer les deux lignes qui règlent `burn` :
   ```lua
   if v.elec > 0.60 or v.dechets > 0.60 then burn = math.max(0.1, burn - 0.1)
   elseif v.elec < 0.40 and v.eau > 0.90 and v.dechets < 0.50 then burn = burn + 0.05 end
   ```
   La coupure à 0,80 ne change pas : cela ne fait que baisser le burn. Puis `reboot`, bouton. Essai : `set essai dechets`, `reboot`, armer : coupure ; `settings.unset("essai")`, `settings.save()`, `reboot`, réarmer, relire actif.
4. **Palier** 20 (`set palier 20`) : le programme se limite seul à ce que l'électricité absorbe. Relire température, eau, dégâts, déchets après 10 min.
5. **Objets requis** (`pi_ae_craft` `dry` d'abord, patron pour chaque manque, rien à la main) :

   | Objet | Nb | Recette |
   |---|---|---|
   | `mekanism:sps_casing` | 72 (60 + 12 pour les ports) | 4 Po en croix, 1 Pu au centre, 4 HDPE aux coins |
   | `mekanism:sps_port` | 3 | 4 coques en croix + 1 circuit ultime |
   | `mekanism:supercharged_coil` | 1 | 3 cuivre / circuit ultime, laser, circuit ultime / 3 Po |
   | `mekanism:structural_glass` | 123 (31 crafts) | 4 acier en croix + 1 verre → 4 (vérifier le verre avec `pi_recipes`) |
   | laser, 5 circuits ultimes | | patrons à vérifier |
   | E2 : SNA, ~60 tubes sous pression, interface, flux point, émetteur, cellule chimique, briques ~180 | | SNA : recette dans `plans/antimatiere.md` |

   Pastilles : 291 Po (288 + 3), 72 Pu. Le stock sous 300 / 80 suffit tout juste : commander la bobine **après** les coques, quand le Po est remonté.
6. **Ordre** : verre et laser (sans pastilles) → coques par 16 à mesure → ports → bobine. **Retour arrière** : décocher le requester 3 et lever le levier (8280,70,7881) arrête tout.
7. **Fini quand** : 60 coques, 3 ports, 123 verres, 1 bobine au ME ; programme modifié essayé ; tonneau et déchets relus. Les pastilles prennent des heures : point stable possible avec requester actif ; le rapport dit combien manquent.

## Pose : E2 (à détailler sur la carte au début de l'étape)

1. Chunk x8256-8271 z7904-7919 : « Chunk Loading » sur le flux point du SPS (accord du joueur).
2. Plancher y67 x8263-8272 z7896-7913 depuis le pont (aimant allumé, jamais de trou).
3. Coque bas → haut. Chaque face, lignes 0 à 6 : `0011100 / 0122210 / 1222221 / 1222221 / 1222221 / 0122210 / 0011100` (0 vide, 1 coque obligatoire, 2 libre = port ou verre). Intérieur : air et la bobine.
   - Port d'entrée Po 8267,69,7906 (face nord). Port de sortie 8265,71,7906 (configurateur accroupi), interface ME devant en z7905. Port d'énergie 8270,71,7909, flux point 8271,71,7909, **bobine collée dedans** 8269,71,7909. Une bobine sans port empêche la formation.
   - Monter au-dessus de y72 depuis les murs ou un échafaudage retiré ensuite.
4. Câble ME : depuis le y66 x8271 (z7890) vers le sud jusqu'à z7905, puis vers l'interface et l'émetteur.
5. SNA 2 : avant au nord, arrière contre le tube à déchets y71 z7874 (poser à côté, **ne rien casser** ; ciel libre). Tube de sortie : z7872, descente y66, est x8281, sud jusqu'à z7904, ouest x8267, montée y69 z7905 (calculé : contrôler qu'aucun bloc ni câble n'est sur le tracé, et qu'il ne touche pas le tube à déchets).
6. Cellule chimique dans un lecteur avec une case libre ; émetteur antimatière arrêt à 2 300 mB (reste pour 6 blocs et le nucléosynthétiseur, à ajuster).
7. Palier 52 par étapes (24, 36, 52), chacun stable 10 min ; une coupure ou de l'instabilité : rester coupé et le dire.

## Pose : E3 (grandes lignes)

1. Cristalliseur (antimatière → pastille, 1 000 mB) et 2 pastilles ; nucléosynthétiseur = 4 alliages atomiques aux coins, 2 circuits ultimes, 2 pastilles d'antimatière, 1 `steel_casing` (`ACA / PXP / ACA`).
2. Nucléosynthétiseur : 2 000 ticks par opération, 40 000 FE/t, pas de carte de vitesse : 36 opérations à 1 mB = 1 h par bloc. **Utiliser la recette compressée** (`compressed_enriched_thermonuclear` + 9 mB) : 4 opérations par bloc, ~7 min.
3. Patrons de toute la chaîne, puis la commande de contrôle.

## Coques : goulot mesuré (01/01) et choix

| Voie | Pastilles Po / 5 min | Reste (29 coques) | Condition |
|---|---|---|---|
| A. **retenue** : réacteur réarmé, tout le Po aux coques, eau débloquée | 6 à 7 (mesuré) ; burn = demande (~12 mB/t) / 10 000 mB par pastille | ~40 min de serveur | aucune |
| B. burn au palier 20 (turbine « Dumping excess » + règle `elec > 0.60` du programme) | 12 (calculé) | ~20 min | touche une garde : **accord du joueur** |
| C. palier 52, même changement | 31 (calculé) | ~8 min | idem, paliers à valider |
| D. SNA 2 réveillé | +0 : le SNA 1 absorbe déjà tout | — | inutile |

## Résultat (rempli par la session d'étape, 10 lignes au plus)

- **E1 : 3 ports, 1 bobine, 124 verres au ME ; coques 31 + 29 en cours** (CPU 3, 17/29 faites, ~40 min, sans geste ; le stock ne monte qu'à la fin).
- Goulots trouvés : réacteur arrêté (redémarrage, réarmé), Po stocké en concurrence (requester Po décoché), **eau du ME à 0** (la commande ne démarrait pas).
- Requester 3 : Po décoché, Pu 32, coques 60 **par 29** (remettre 4 / 80 / recocher après, Po seulement si utile).
- **E2 finie (01/01)** : SPS formé et en marche, SNA 2 réveillé, antimatière au ME sans geste (93 mB ; +5 mB en 5 min au début), palier 52 (577 °C, dégâts 0 %, 10 min stables). Contrôle par `pi_blocks` et écrans (pas d'agent : zone hors des chunks vus de la base).
- Écarts : flux point en priorité -10 ; 2e point de chunk 8272,66,7906 ; câble ME en x8265.
- **Pas fini** : émetteur sans filtre (aucun arrêt à 2 300 mB). Cellule 1k antimatière : capacité bien au-delà du besoin, pas un arrêt.
- Requester 3 : Po décoché, Pu 80, `sps_casing` 4. **Suite : E3.**

### E3 (01/01) : **pas fini**
- Prouvé sans geste : 24 `compressed_enriched_thermonuclear` commandés et reçus. 19 blocs thermo au ME.
- Posé : cristalliseur 8185,68,8051 (réglé), fournisseur 8185,68,8052 (**vide**), flux 8185,68,8050 (100 000). Nucléosynthétiseur réservé en 8187,68,8051.
- **02/01** : réacteur réarmé (dégâts 0 %, déchets 0). **1re pastille faite sans geste** (amorçage : sortie factice `cyclic:emerald_sword`, commande, annulation). Patron pastille (1 000 mB → 1) dans le fournisseur 8185,68,8052 ; patron de table du nucléosynthétiseur (`mekanism:antiprotonic_nucleosynthesizer`) en matrice.
- Requester 4, ligne 6 : `pellet_antimatter` stock 2 (1 au ME) : la 2e se fait seule à 1 000 mB. **La décocher dès que le nucléosynthétiseur est commandé** (sinon elle reprend 2 000 mB avant le shining).
- Antimatière au ME : 124 mB (+11 en ~5 min, nuit en partie).
- **Suite** : commander le nucléosynthétiseur, décocher la ligne 6, le poser 8187,68,8051 (fournisseur 8187,z8052, flux 8187,z8050), encoder `compressed_enriched_shining` (amorçage par sortie factice, 9 mB), puis le bloc à l'infuseur (fournisseur avancé 8181 : bloc thermo S, 4 compressés D), puis commander 6 blocs. Puis patron du mineur T7 (`zones/crafts.md`).
