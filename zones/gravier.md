# Module Gravier (x8200-8215 z8085-8123)
Chunks forcés (27/12), `plans/chunks.md`. Loin : crusher T1 oui, le reste non testé.

> **Contrôlé le 26/12/2026** ; écho posé le 27/12 ; **ligne sable et 3 émetteurs contrôlés le 01/01/2027**.

Allée z8102-8106 ; bords du vide : z8085, x8200, x8215, z8123.

## Tamis T3 : x8201-8205 y68-71 z8086-8090, contrôleur 8203,69,8090

| Port ou pièce | Position | Réglage |
|---|---|---|
| Bloc de palier (améthystine) | 8203,70,8088 | T4 = `botanicalextramachinery:crimson_dragonstone_block` |
| Énergie | 8201,69,8088 `normal` (1 M FE), accessor 8200,69,8088 | 8205,69,8088 `tiny` obligatoire, non alimenté |
| Entrée gravier | 8202,69,8090, export 8202,69,8091 (4 vitesse) | émetteur 8201,69,8091 (face est) : osmium < 30 000 |
| Entrée poussière **et sable** | 8204,69,8086, export 8204,69,8085 face sud : filtres poussière + sable, 3 vitesse, capacité, redstone avec signal | 5 émetteurs en OU (ci-dessous) |
| Sorties | imports 8204,69,8091 et 8202,69,8085 | 4 vitesse |

- **Émetteurs « en dessous du seuil »** : chargé < 1 024 (8204,70,8085), redstone < 10 000 (8204,68,8085) ; **certus < 16 000** (câble 8205,68), **soufre < 4 096** (8205,70), **fluorite < 4 096** (8206,69), tournés vers la pierre taillée 8205,69,8085 qui alimente le bus. Ne pas la casser.
- Sable et poussière partent ensemble, surplus en cellule D ; sable : requester 1 (8 192, lots 2 048). Testé.
- **Mesuré : ~80 graviers/s** (16 / 160 000 FE).

## Tamis T3 n° 2 : x8209-8213 y68-71 z8086-8090, contrôleur 8211,69,8090

Copie du n° 1. 8210,69,8086 = port de sortie `small`. Palier 3 lu (16 par cycle). Flux point 8208,69,8088 (limite 80 000) sur le port `normal`.

| Entrée | Bus | Arrêt |
|---|---|---|
| `exdeorum:crushed_end_stone` port 8210,69,8090 | export 8210,69,8091 face nord | émetteur 8209,69,8091 face est : `kubejs:azure_silver_ore_chunk` < 2 048 (arrêt et reprise testés) |
| `exdeorum:crushed_blackstone` port 8212,69,8086 | export 8212,69,8085 face sud | émetteur 8212,70,8085 face bas : `ancient_debris` < 1 024 |

**Écho** : 2e émetteur 8210,70,8091 face bas, `echo_shard` < 64 : l'export end stone tourne si azure silver **ou** écho manque (testé).

Exports 4 vitesse + redstone avec signal. Imports 8212,69,8091 et 8210,69,8085 (4 vitesse). Requester 2 : end stone broyée 1 024, blackstone 512.

## Crusher T2 : x8202-8204 y68-72 z8120-8122, contrôleur 8203,69,8120

- **Mesuré : 160 graviers/s** (16 pierres + 1 000 mB + 160 000 FE → 32). Gravier arrêté à 4 096 (émetteur 8200,69,8121, face est).
- Azurine 8203,68,8121 ; usines Absolute broyage / purification / enrichissement en 8203,69-71,8121.
- Pierre : export 8201,69,8121 → port 8202,69,8121. Sortie : `small` 8202,70,8121, import 8201,70,8121 (4 vitesse). 8204,70,8121 `tiny` avec **1 pierre lisse exprès**, ne pas la retirer.
- Énergie : `normal` 8203,69,8122, accessor 8203,69,8123.
- Eau : source 8202,67,8119, pompe 8202,68,8119 (4 vitesse, flux 8201,68,8119, 1 000 FE/t) → 8203,68,8120.
- 2e port 8203,68,8122 : **lave** du ME, export 4 vitesse 8203,68,8123 face nord.
- Fournisseur 8205,69,8121 (port 8204,69,8121) : 6 patrons, bloquant.
- Entrer : façade 8202,69-70,8122, côté z8123.

## Pierre et obsidienne

- 3 `cobblefordays` T5 : 8207,66,8115 ; 8208,66,8116 ; 8207,65,8116. **Ne jamais les casser** (vide dessous).
- Imports sur le câble 8207,66,8116 (faces nord, est, dessous) : 4 vitesse + redstone actif avec signal. Émetteur 8206,66,8116 face est (< 50 000 pierres).
- Mesuré : 60 pierres/s.

## Fire Attuned T1 (pierre → lave) : x8207-8208 y68-69 z8113-8114

- Contrôleur 8207,69,8113 (face nord) : 128 pierres + 20 000 FE → 32 000 mB, 8 ticks. 8207,68,8113 et 8208,69,8114 vides, requis.
- Pierre : export 8209,69,8113 face ouest → port `small` 8208,69,8113. Arrêt : émetteur 8210,69,8113 face ouest (lave < 256 seaux), ancre face est de 8209,69 à garder.
- Lave : port 8208,68,8113, import 8209,68,8113. Flux point 8207,70,8114 (8 000) sur `tiny` 8207,69,8114.
- Câble y66 x8206, montée 8209,67-69. Arrêt et reprise testés (lave jusqu'à 800 seaux).
- Obsidienne : Blast Chiller 8206,69,8108, creusets 8205 et 8207,69,8108 sur uranium, import 8206,70,8108, émetteur 8206,71,8108 (< 5 000), flux 8206,68,8108. ~6/min.

## Water Condenser T1 : x8207-8209 y68-70 z8120-8122 (27/12)

- y68 : énergie `normal` ; y70 : énergie `tiny` (requis) ; 8 circuits à chaque. Cœur 8208,69,8121 : diamatine renforcée. Contrôleur 8208,69,8122 (face sud), réservoirs en 8208,69,8120 et 8207/8209,69,8121.
- Coins y69 : **4 ports de fluide obligatoires** : `normal` 8209,69,8120, 3 `small`.
- Flux point 8208,67,8121 (xFlouu's Network).
- Sortie : import 8210,69,8120 face ouest (2 vitesse + redstone, actif **sans** signal), câbles x8210 z8117-8120.
- Arrêt : émetteur 8210,68,8120 face haut, eau ≥ **100 000 B** (cellule fluide 16k, drive 8185).
- Mesuré : +4,38 M mB en 5 min ; arrêt et reprise testés.

