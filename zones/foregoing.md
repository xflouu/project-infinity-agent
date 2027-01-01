# Zone latex et plastique (Industrial Foregoing)

> **Posée et testée le 27/12** (commandes au ME réussies). Chimie module 2, x8160-8174 z8043-8059, sol pierre lisse y67, câbles ME y66, montées z8047.

**Chunks forcés** (27/12) : points 8165,68,8046 (z8032-8047) et 8172,66,8055 (z8048-8063). Latex en hausse joueur au réacteur (+21 000 mB en 8 min).

## Latex

- 4 groupes, bûches de chêne en x8161, 8165, 8169, 8173, y68 z8050, 4 `fluid_extractor` autour de chacune (dos contre la bûche), point de flux sous la bûche, câble universel en y67.
- Au-dessus : `active_formation_plane` (filtre `oak_log`, puise au ME) sur la bûche, bus d'import sur chaque extracteur (16).
- Mesuré : ~4,4 mB/t à 16 extracteurs. Latex au ME en fluide.

## Caoutchouc

- `latex_processing_unit` 8164,68,8046 (flux 8165). 750 latex + 500 eau → 1 `dryrubber` entier.
- Bus d'export latex 8164,68,8047 nord (carte redstone, actif avec signal) ; bus d'export eau 8164,69,8046 bas (**eau prise au ME**, pas de pompe) ; bus d'import 8164,67,8046 (filtre `dryrubber`).
- Arrêt : émetteur 8163,68,8047 est, `dryrubber` 128, torche éteinte. Arrêt et reprise vus.

## Plastique et cadre simple

- `dryrubber` → `plastic` : four 8207,68,8045, fournisseur étendu 8208 (`zones/fonte.md`). 16 en 28 s. Requester 3 : 64 par 16.
- `dissolution_chamber` 8168,68,8046 (flux 8169), fournisseur **non bloquant** 8168,68,8047 (01/01), bus d'import 8168,67,8046 (filtre `machine_frame_simple`).
- `machine_frame_simple` : 4 commandés avec un reste de latex dans la chambre, arrivés sans geste en 71 s (01/01, 250 mB chacun).
- Un reste de latex est sans effet en non bloquant (les 8 cases à 1 objet refusent un 2e jeu). Ne pas repasser en bloquant : le reste bloquerait le fournisseur.
- Le latex du ME est bu par l'unité tant que `dryrubber` < 128 : un cadre commandé alors peut manquer de latex.

## Reste

- Agrandir : groupes sur z8055, machines sur z8046 en x8171 (chambre : même réglage non bloquant).
- Lumière : glowstone pas posée (~27).
