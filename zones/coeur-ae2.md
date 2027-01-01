# Cœur AE2 (x8175-8190 z8085-8123)

> **Contrôlé sur la carte : matrice (26/12) et drives (27/12).** CPU relus le 01/01.

Sol y67, câbles y66. Canaux infinis. **Jamais `ae2 channelmode`.**

**De loin** : chunks du cœur et du câble x8194 forcés (31/12, `plans/chunks.md`) ; marche joueur loin vérifiée le 01/01 (`plans/chunks.md`).

## En place

| Quoi | Position | Réglage |
|---|---|---|
| Contrôleur | 8195,66,8102, sous l'avenue | point de flux 8196,66,8102 (20 000 FE/t) |
| Flux Accessor | 8195,66,8099 | point 8196,66,8099 (priorité -50, 5 000 FE/t) |
| Drives | 8182 à 8185,68,8087, façade sud | 8182 (plein) et 8183 priorité 0 ; **8184 priorité 10** ; **8185 priorité 20** ; 8182-8184 pleins (10 cases) |
| Cellules filtrées | drive 8184 : A case 0, B case 1 | 64k + carte de vide + répartition égale ; voir « Trop-plein » |
| Cellules C et D | drive 8185 : C case 0, D case 6 (fluide 16k case 1, 4 × 256k cases 2-5, 5 libres) | 64k + vide + répartition égale ; voir « Trop-plein » |
| Cellule fluide 1k | drive 8184, case 5 (posée 26/12, sans filtre) | prévue pour l'eau ; vide |
| Réserve Powah | plug 8189,68,8088 ; cellule 8189,69,8088 ; point 8189,70,8088 | posée là par le joueur, ne pas démonter |
| CPU | 8184-8185,68-69,8092 : 128k + 128 co-proc ; 8187,68-69 : 64k + 64 ; 8189,68 : 64k | les 3 en « tous » (01/01) |
| Terminaux | craft 8184,69,8093 ; encodage 8185,69,8093 | face sud |
| Requester 1 | 8188,69,8093 | 16 lignes : sable 8 192 (lots 2 048), fluix, processeurs 1 024/128, poussière, circuits, alliages, acier, verre, bâtons, pain |
| Requester 2 | 8190,69,8093 | pierre lisse, briques, câbles, tuyaux, silicium 512/64, matrices 128/32, vitre 64/16, `crushed_blackstone` 512 lots de 32 (pas 128), `crushed_netherrack` 128 lots de 32, `hdpe_sheet` 256 lots de 16, `black_iron_ingot` 64 lots de 48, `sulfur_dust` 2 048 lots de 64, `netherrack` 384 lots de 48 |
| Circuit Slicer | 8176,68,8093 | fournisseur 8176,68,8094 (bloquant, priorité 10) |
| Extended Inscribers | 8177 et 8178,68,8093 ; final 8181 | 3 patrons finaux dans chaque fournisseur z8094 |
| Requester 3 | 8190,70,8093 | `iron_block`, `diamond_block`, `sculk`, `plastic`, `tin_dust` 64/32, `cobalt_ingot` 64/8, `livingrock` 64/4, `livingwood` 64/3, `coal_block` 64/16 (dernière ligne, vue servie) : petits lots ; `ae2:blank_pattern` 64/16 ; façade pierre lisse 16/4 ; `pellet_polonium` 300/16 (**décochée** 01/01), `pellet_plutonium` 80/16, `sps_casing` 4/4 (dernière ligne) ; défiler : `pi_ui` 297,134 plusieurs fois |
| Requester 4 | 8190,71,8093 (01/01) | cristaux `matc` inferium 8, prudentium 4, tertium 2, imperium 2 (neufs) ; `supremium_ingot` 16 par 2 ; 1 à 3 pleins |
| Point d'accès sans fil | 8190,69,8101 | portée 133 ; **carte de dimension mise par le joueur (27/12) : ME accessible partout**, autres dimensions comprises (lu par la chef le 27/12) |
| **Assembler Matrix** | **6×6×6** (maximum) : x8184-8189 y68-73 z8108-8113, câble y66 x8187 z8105-8108, montée 8187,67,8108 | 56 cadres, 96 vitres, cœurs : 46 patrons (1 656 places), 13 craft, 5 vitesse ; plus de 229 patrons (les lire dans la matrice) ; 6 anciens cœurs de patrons en place  |

## Trop-plein des mineurs (A, B : 26/12 ; C : 27/12)

- **A** (case 0) : les 16 `silentgems:*_nether_ore` + soulium ore. **B** (case 1) : quartz, rubetine, aurantium, citrinetine, verdium, azurine, caerium. Surplus détruit : ~26 700 par type (A), ~71 000 (B), calculé. Améthystine dans aucun filtre.
- **C** (8185) : charbon, lapis, émeraude, diamant (minerais) + 29 minerais `silentgems` (sans topaze, rubis, ardoise à diamant noir : stock nul alors).
- **D** (8185, 01/01) : 24 produits du tamis sable et poussière (dont certus, chargé, soufre, fluorite, lapis, redstone), sans `gold_ore_chunk`. Reçoit (lu : 23 types, 39 808 objets). 
- Drive 8184 case 4 : chimie (combustible fissile, ne pas sortir).
- **Ne jamais vider un type de A ou B** sans vérifier (une autre cellule passerait devant). Ne pas réordonner les cases.
- Place libre : ~325 000 octets (27/12).

## Utilisation

- **3 commandes en parallèle** (01/01) : 8184 et 8189 étaient « joueur seulement », passés en « tous » (bouton de mode, sous la vue en arbre : `widget` 3 ; cycle tous → joueur → machines).
- Supremium : 12 patrons en matrice, substitution active (cristaux usés repris).

- **Patron de craft neuf** : ouvrir la matrice en 8187,69,8113 (ou toute face) et shift-cliquer le patron depuis l'inventaire. Pour en sortir un : `pi_ui` (131+18 × colonne, 59+18 × rangée), puis `pi_click` sur une case d'inventaire. Défiler : `pi_ui` 297,118 ou 297,55 (les patrons sont dispersés : parcourir environ 95 pas).
- Ligne requester verrouillée (commande en cours) : la décocher, annuler au CPU, régler, recocher.
- Patron de traitement : dans le fournisseur de sa machine.
- Un requester cassé perd ses réglages. Ligne visible i (0 à 5) : widgets stock 2+5i et lot 3+5i ; objet : `click_slot`, puis `ui_click` 150,31+19i, puis `click_slot`.
- Lot sud réservé aux Assembler Matrix.
