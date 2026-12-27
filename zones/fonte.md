# Module Fonte (x8200-8215 z8043-8081)

> **Contrôlé sur la carte : oui, le 26/12/2026** (infuseurs à blackstone démontés). Filtres des autres bus pas relus.

Chunk x8192-8207 z8032-8079 forcé par le joueur. Pour x8208 et plus : non confirmé. Machines z8045, câbles z8046.

## Minerais classiques

Chaîne : export 8204,68,8046 → enrichissement ultime 8204,68,8045 → import 8204,69,8045 → export des poudres 8205,69,8045 → fonderie absolue 8205,68,8045 → import 8205,68,8046.

- **Nouveau minerai** : son filtre sur 8204,68,8046, puis sa poudre sur 8205,69,8045.
- Uranium : filtres sur les trois bus (testé le 26/12).
- La face de l'enrichissement vers la fonderie reste sur « rien » : l'éjection bloquait.
- La fonderie finit un métal avant le suivant (~40/s). Vide le 26/12, plus de poudre d'or au ME.

## Morceaux → minerai

Coffre à compactage 8201,68,8045, export 8201,68,8046, import inversé 8200,68,8045 : 17 types filtrés. Bore, lithium, magnésium et thorium n'ont pas de suite.

## Autres machines

| Machine | Position | Usage |
|---|---|---|
| Four en netherite (`ironfurnaces`) | 8207,68,8045 | acier, verre, pierre, pierre lisse, et cuisson à la main ; sortie au ME. Les anciennes notes disent « à cristal » |
| Son fournisseur | 8208,68,8045 | patrons du four (**plein, 9/9**, dernier : quartz noir, 27/12) ; un seul four pour tout |
| Factory de broyage **ultime** | 8210,68,8045, fournisseur 8211,68,8045 (7/9) | patrons : pain → 7 bio fuel, lingots fer/or/osmium → poudres, pierre → gravier, fluix, débris. Éjection active |

La blackstone vient des extrudeurs (`zones/blackstone.md`) ; les infuseurs ont été démontés le 26/12.

## Netherite (chaîne testée)

- Patron débris → 3 `netherite_scrap` dans le fournisseur 8211 : le broyeur fait 3 `mekanism:dirty_netherite_scrap`, l'export 8204,68,8046 (filtre ajouté) les envoie à l'enrichissement.
- Lingots azure silver et cobalt : patrons dans le fournisseur 8208 (four). Azure ore : 4 morceaux, patron dans la matrice.

Bore et magnésium : 2 morceaux chacun dans le coffre 8201, sans consommateur ; lithium et thorium : 0.

Dalle libre z8064-8070 : casser l'end stone au marteau.
