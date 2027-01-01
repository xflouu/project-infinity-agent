# Mechanical Empowerer T1 (`element_ingot`)

> **Posé et testé le 31/12** : 9 `element_ingot` commandés, arrivés sans geste en ~38 s. Chimie module 2, lot sud. Sol pierre lisse y67, câbles fluix y66.

## En place

| Quoi | Position | Réglage |
|---|---|---|
| Structure 7×3×3 | x8151-8157 y68-70 z8078-8080 | formée, palier 1 ; contrôleur `8154,69,8078` face nord |
| Port d'entrée / sortie | 8151 / 8157,69,8079 | petits ports d'objets (4 cases) |
| Fournisseur ME | 8150,69,8079 (montée y66-68) | **bloquant** ; 4 patrons : 40 essences + 1 fer → `kubejs:<fire|air|water|earth>_ingot` |
| Bus d'import | 8158,69,8079 face ouest (montée y66-69) | sans filtre |
| `element_ingot` | Assembler Matrix | patron de craft (les 4 lingots) |
| Flux point | 8154,71,8079 | limite 100 000, « Chunk Loading » (z8064-8079) |
| Flux point | 8153,66,8080 (sous le sol) | limite 8 000, « Chunk Loading » (z8080-8095) |
| Câble | z8062 x8159-8170, x8159 z8062-8081, z8081 x8150-8159 | relié au réseau principal par 8171,66,8062 |

400 000 FE par lingot. Sol : x8150-8159 z8076-8081, bande x8158-8160 z8064-8075, x8158-8169 z8062-8063.

## Reste / agrandir

- 2e exemplaire : z8073-8075, même motif, câble x8159 déjà là.
- Geste de mise en service (une fois) : 4 recettes lancées à la main dans le port pour obtenir les sorties des patrons.
- Essences : `zones/ferme.md`.
