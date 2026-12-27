# Module Gravier (x8200-8215 z8085-8123)

> **Contrôlé sur la carte : blocs du tamis n° 2 et sol le 26/12/2026** ; pierre et Fire Attuned le même jour.

Allée z8102-8106. Bords au-dessus du vide : z8085, x8200, x8215, z8123.

## Tamis T3 : x8201-8205 y68-71 z8086-8090, contrôleur 8203,69,8090

| Port ou pièce | Position | Réglage |
|---|---|---|
| Bloc de palier (améthystine) | 8203,70,8088 | T4 = `botanicalextramachinery:crimson_dragonstone_block` |
| Énergie | 8201,69,8088 `normal` (1 M FE), accessor 8200,69,8088 | 8205,69,8088 `tiny` obligatoire, non alimenté |
| Entrée gravier | 8202,69,8090, export 8202,69,8091 (4 vitesse) | émetteur 8201,69,8091 (face est) : osmium < 30 000 |
| Entrée poussière (sable retiré) | 8204,69,8086, export 8204,69,8085 face sud | émetteurs certus chargé < 1 024 (8204,70,8085), redstone < 10 000 (8204,68,8085) |
| Sorties | imports 8204,69,8091 et 8202,69,8085 | 4 vitesse |

- **Mesuré : ~80 graviers/s**, 16 par cycle, 160 000 FE par cycle (40 000 FE/t calculé), sorties vides, port plein.
- **Après un changement de palier, casser et reposer le contrôleur** : sinon il reste « Tier 1 / waiting for inputs ».
- Ramasser ce qui tombe dans le cadre : ouvrir les vitres 8205,69-70,8089 et entrer.
- À la main : port 8204,69,8086, debout 8206,68,8085. Ne rien y laisser.

## Tamis T3 n° 2 : x8209-8213 y68-71 z8086-8090, contrôleur 8211,69,8090

Copie du n° 1 (+8 en x) ; 8210,69,8086 = port de sortie `small`. Palier 3 lu (16 par cycle). Flux point 8208,69,8088 (limite 80 000) sur le port `normal`.

| Entrée | Bus | Arrêt |
|---|---|---|
| `exdeorum:crushed_end_stone` port 8210,69,8090 | export 8210,69,8091 face nord | émetteur 8209,69,8091 face est : `kubejs:azure_silver_ore_chunk` < 2 048 (arrêt et reprise testés) |
| `exdeorum:crushed_blackstone` port 8212,69,8086 | export 8212,69,8085 face sud | émetteur 8212,70,8085 face bas : `ancient_debris` < 1 024 |

Exports 4 vitesse + redstone actif avec signal. Imports 8212,69,8091 et 8210,69,8085 (4 vitesse). Requester 2 : end stone broyée 1 024, blackstone broyée 512 (lots 32).

## Crusher T2 : x8202-8204 y68-72 z8120-8122, contrôleur 8203,69,8120

- **Mesuré : 160 graviers/s** (16 pierres + 1 000 mB d'eau + 160 000 FE → 32). Gravier arrêté à 4 096 (émetteur 8200,69,8121, face est).
- Azurine 8203,68,8121 ; usines Absolute broyage / purification / enrichissement en 8203,69-71,8121.
- Pierre : export 8201,69,8121 → port 8202,69,8121. Sortie : `small` 8202,70,8121, import 8201,70,8121 (4 vitesse). 8204,70,8121 `tiny` avec **1 pierre lisse exprès**, ne pas la retirer.
- Énergie : `normal` 8203,69,8122, accessor 8203,69,8123.
- Eau : source 8202,67,8119, pompe 8202,68,8119 (**4 cartes de vitesse**, flux 8201,68,8119, 1 000 FE/t), tuyaux vers 8203,68,8120 (640 000 mB). Débit ~164 mB/t calculé ; besoin 250 à plein régime, 125 pour nourrir le tamis.
- 2e port 8203,68,8122 : **lave** du ME, export 4 vitesse 8203,68,8123 face nord.
- Fournisseur 8205,69,8121 sur le port 8204,69,8121 : 6 patrons, mode bloquant ; netherrack, end stone, blackstone vus ; sable et poussière non revérifiés.
- Ouvrir la structure : casser la façade 8202,69-70,8122 et entrer par la niche (z8123 côté sud).

## Pierre et obsidienne

- **3 générateurs** `cobblefordays` T5 sous le sol : 8207,66,8115 ; 8208,66,8116 ; 8207,65,8116. **Ne jamais les casser** (vide dessous).
- Imports sur le câble 8207,66,8116 (faces nord, est, dessous) : 4 vitesse + redstone actif avec signal. Émetteur 8206,66,8116 face est (< 50 000 pierres).
- **Mesuré le 26/12 : 60 pierres/s.**

## Fire Attuned T1 (pierre → lave) : x8207-8208 y68-69 z8113-8114

| Pièce | Position | Réglage |
|---|---|---|
| Contrôleur (face nord) | 8207,69,8113 | 128 pierres + 20 000 FE → 32 000 mB, 8 ticks |
| Entrée pierre `small` | 8208,69,8113 | export 8209,69,8113 face ouest : pierre, 4 vitesse + redstone |
| Arrêt | émetteur 8210,69,8113 face ouest | lave < 256 seaux ; ancre face est de 8209,69 (ne pas la retirer : un bus ne lit pas un émetteur de son propre câble) |
| Sortie lave `small` | 8208,68,8113 | import 8209,68,8113 face ouest, 4 vitesse |
| Énergie `tiny` | 8207,69,8114 | flux point 8207,70,8114, limite 8 000 (2 500 FE/t calculé) |
| Entrées libres | 8207,68,8113 (fluide), 8208,69,8114 (sortie objets) | vides, nécessaires à la structure |

- Câble : y66 x8206 (z8116→8113) puis vers l'est, montée 8209,67-69.
- **Arrêt et reprise testés le 26/12.** Au premier remplissage la lave a fini à 800 seaux (tampon des ports), au-dessus du seuil.
- **Obsidienne** : Blast Chiller 8206,69,8108, creusets 8205 et 8207,69,8108 sur uranium, exports de pierre au-dessus, import 8206,70,8108, émetteur 8206,71,8108 (< 5 000), flux 8206,68,8108 (500 FE/t). ~6/min.

## Marche de loin

- Crusher : oui (vu en T1). Tamis : non mesuré, à l'arrêt tant que l'osmium (64 761) dépasse 30 000.
