# Crafts géants, module 0, lot sud « Tables et PackagedAuto » (x8176-8189 z7949-7954)

> **Contrôlé sur la carte : oui, 01/01/2027** (blocs, sol sans trou, commandes au ME réussies).

Sol y67 en pierre lisse (8189,67,7950 en briques : avenue). Une torche en 8180,68,7952 (déjà là, pas posée par ce lot).

## En place

| Quoi | Position | Réglage |
|---|---|---|
| Packager | 8183,68,7951 | porte-recettes (2e exemplaire, mêmes recettes) |
| Unpackager | 8186,68,7951 | porte-recettes |
| Elite Package Crafter (7×7) | 8185,68,7951 | vide ; collé à l'Unpackager, rien à lier |
| Advanced Package Crafter (5×5) | 8187,68,7951 | idem, alimenté par le ME |
| Package Recipe Encoder | 8181,68,7953 | sans câble ; garde les 2 recettes encodées |
| Câble ME verre fluix | y66 : x8194 z7951-7978, puis z7951 x8183-8193 | montées y67 sous 8183, 8185, 8186, 8187 |

- All Pattern Linker **démonté** (au ME avec le Binder) : `elite_table` ne sortait pas de lui.
- Recettes encodées : `elite_table` (page 1) et `caerium_miner` (page 2), type « Advanced ».
- **Prouvé (01/01)** : `caerium_miner` 18 s, `elite_table` 20 s (avant la pose de l'Elite), `elite_crafter` 18 s, `caerium_miner` 18 s avec les deux crafters. Composants en stock.
- `elite_table` sans stock de composants : faisable mais long (black iron, autel de sang : ~15 min pour 48 lingots ; il en faut ~96). Un essai annulé à 15 min avec l'Elite en place.
- Chunk x8176-8191 z7936-7967 forcé, points de flux 8186,66,7950 et 7952 ; câble ME x8194 forcé.

## Ajouter une recette (ex. mineur T7, 7×7)

1. Encodeur : flèches jusqu'au type « Elite » (7×7), page suivante (boutons du haut), remplir la grille objet au curseur, vérifier le résultat, bouton « save » (sous la flèche du haut à droite). Un porte-recettes doit être dans la case en haut à gauche.
2. Enregistrer sur **les deux** porte-recettes, puis les remettre dans Packager et Unpackager. Le shift-clic les y envoie dans l'encodeur seulement ; dans les machines, clic gauche sur la case.
3. Le mineur T7 demande 1 `shining_alloy_block` en main (cases fantômes). Pas de patron avant.

## Agrandir

- Motif suivant : 8181 / 8180 / 8179,68,7951 (crafter, Unpackager, crafter), même Packager ; prolonger le câble y66 z7951 vers l'ouest (montée sous chaque machine). 2e rangée z7953.
- Patrons en matrice : `encoder`, `packager`, `unpackager`, `recipe_holder` (→2), `elite_crafter`.
