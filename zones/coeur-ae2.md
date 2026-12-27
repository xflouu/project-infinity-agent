# Cœur AE2 (x8175-8190 z8085-8123)

> **Contrôlé sur la carte : matrice et drives oui, le 26/12/2026** (216 cases, sol à z8108-8114, câble) ; drives relus le 27/12. Requesters : premières lignes vertes. CPU non relus.

Allée z8102-8106. Sol y67, câbles y66. Canaux infinis sur le serveur (56 utilisés au dernier relevé). **Ne jamais lancer `ae2 channelmode`.**

**De loin** (27/12) : au réacteur (z7873), une interface a été servie par le ME, chunks du cœur non forcés par un point à nous.

## En place

| Quoi | Position | Réglage |
|---|---|---|
| Contrôleur | 8195,66,8102, sous l'avenue | point de flux 8196,66,8102 (20 000 FE/t) |
| Flux Accessor | 8195,66,8099 | point 8196,66,8099 (priorité -50, 5 000 FE/t) |
| Drives | 8182 à 8185,68,8087, façade sud | 8182 (plein) et 8183 priorité 0 ; **8184 priorité 10** ; **8185 priorité 20** ; les 10 cases de 8182-8184 sont prises |
| Cellules filtrées | drive 8184 : A case 0, B case 1 | 64k + carte de vide + répartition égale ; voir « Trop-plein » |
| Cellule C | drive 8185 (1 case prise, 9 libres) | 64k + vide + répartition égale ; voir « Trop-plein » |
| Cellule fluide 1k | drive 8184, case 5 (posée 26/12, sans filtre) | prévue pour l'eau ; vide |
| Réserve Powah | plug 8189,68,8088 ; cellule 8189,69,8088 ; point 8189,70,8088 | posée là par le joueur, ne pas démonter |
| CPU | 8184-8185,68-69,8092 : 128k + 128 co-proc ; 8187,68-69 : 64k + 64 ; 8189,68 : 64k | modes non vérifiés |
| Terminaux | craft 8184,69,8093 ; encodage 8185,69,8093 | face sud |
| Requester 1 | 8188,69,8093 | 16 lignes : sable, fluix, processeurs 1 024/128, poussière, circuits, alliages, acier, verre, bâtons, pain |
| Requester 2 | 8190,69,8093 | pierre lisse, briques, câbles, tuyaux, silicium 512/64, matrices 128/32, vitre 64/16, `crushed_blackstone` 512 lots de 32 (pas 128), `crushed_netherrack` 128 lots de 32, `hdpe_sheet` 256 lots de 16, `black_iron_ingot` 64 lots de 48, `sulfur_dust` 2 048 lots de 64 |
| Circuit Slicer | 8176,68,8093 | fournisseur 8176,68,8094 (bloquant, priorité 10) |
| Extended Inscribers | 8177 et 8178,68,8093 ; final 8181 | 3 patrons finaux dans chaque fournisseur z8094 |
| Requester 3 | 8190,70,8093 | `iron_block`, `diamond_block`, `sculk`, `plastic` (`zones/goo.md`), `thermal:tin_dust` 64 par 32 (8e ligne), `cobalt_ingot` 64 par 8 (7e ligne) |
| Point d'accès sans fil | 8190,69,8101 | portée 133 ; **carte de dimension mise par le joueur (27/12) : ME accessible partout**, autres dimensions comprises (lu par la chef le 27/12) |
| **Assembler Matrix** | **6×6×6** (maximum) : x8184-8189 y68-73 z8108-8113, câble y66 x8187 z8105-8108, montée 8187,67,8108 | 56 cadres, 96 vitres, cœurs : 46 patrons (1 656 places), 13 craft, 5 vitesse ; 229 patrons (218 lus + briques de pierre et mineurs rubétine, citrinétine, verdium, azurine + bloc de citrinétine, le 26/12), + coffre, quartz noir, breaker, ender casing, itemface, phantom breaker, tenue hazmat, cœur électrolytique, séparateur, tube pressurisé, + carte de vide, de répartition, coffre personnel, réservoir chimique, tablette, oxydeur, infuseur, rotatif, cartes vitesse et gaz, cadre, 2 modificateurs et bloc d'améthystine, vitesse caerium (27/12). 6 anciens cœurs de patrons en place ; + `iron_block` (27/12) |

## Trop-plein des mineurs (A, B : 26/12 ; C : 27/12)

- **A** (case 0) : les 16 `silentgems:*_nether_ore` + soulium ore. **B** (case 1) : quartz, rubetine, aurantium, citrinetine, verdium, azurine, caerium. Surplus détruit : ~26 700 par type (A), ~71 000 (B), calculé. Améthystine dans aucun filtre.
- **C** (8185) : charbon, lapis, émeraude, diamant (minerais) + 29 minerais `silentgems` (sans topaze, rubis, ardoise à diamant noir : stock nul alors).
- Cellules anciennes du drive 8184 : chimie en case 4 (combustible fissile, ne pas sortir).
- **Ne jamais laisser A ou B perdre un type** (retirer tout son stock d'un objet de la cellule) sans vérifier : à vide pour un type, une autre cellule qui le contient passe devant. Ne pas réordonner les cases.
- Place libre : ~325 000 octets (27/12) ; hors cellule C, stock stable sur 7 min (mesuré).

## Utilisation

- **Patron de craft neuf** : ouvrir la matrice en 8187,69,8113 (ou toute face) et shift-cliquer le patron depuis l'inventaire. Pour en sortir un : `pi_ui` (131+18 × colonne, 59+18 × rangée), puis `pi_click` sur une case d'inventaire. Défiler : `pi_ui` 297,118 ou 297,55 (les patrons sont dispersés : parcourir environ 95 pas).
- Ligne requester verrouillée (commande en cours) : la décocher, annuler au CPU, régler, recocher.
- **Patron de traitement** : il reste dans le fournisseur de sa machine.
- Un requester cassé perd ses réglages. Ligne visible i (0 à 5) : widgets stock 2+5i et lot 3+5i ; objet : `click_slot`, puis `ui_click` 150,31+19i, puis `click_slot`.
- 64 processeurs logiques : 18 s. 64 `crafting_unit` : ~24 s, sans gain mesuré depuis la matrice.
- Lot sud : 4 quarts pour des Assembler Matrix (6 par côté au plus, config locale). Rien d'autre n'y va. L'actuelle est au maximum.
