# Quartier Magie (allée x8159-8190 z7976-7980, lot x8159-8175 z7981-7997)

> **Contrôlé sur la carte : oui, le 27/12/2026** (usine d'ardoises complète, sol y67).

## Usine d'ardoises (finie, testée : 2 `compressed_slate` commandées sans geste)

| Quoi | Position | Réglage |
|---|---|---|
| Autel Blood Magic **palier 3** | 8167,69,7989 | cuve 10 000 ; 8 runes vierges y68, 20 runes y67 (x=8164/8170 z7987-7991 ; z=7986/7992 x8165-8169), piliers aux coins (±3) |
| Virtual Sacrificer | 8171,68,7989 | modèle **dragon Self Aware** (2e modèle, pas celui de la chambre) ; lié à l'autel |
| Point de flux | 8172,68,7989 | limite 100 000 FE/t ; sacrificateur 75 000 FE/t |
| Bus d'export | 8171,67,7989 face haute | `hostilenetworks:end_prediction` |
| Fournisseur ME | 8166,69,7989 | bloquant, verrou « redstone bas » ; patron 1 `stone` → 1 `blankslate` |
| Bus d'import | 8168,69,7989 face ouest | filtre `blankslate`, carte de vitesse |
| Comparateurs | 8167,69,7988 (lit l'autel, sortie nord) puis 8166,69,7988 (sortie sud, dans le fournisseur) | redstone 8167 et 8166,69,7987 sur pierre lisse |
| Matrice (cœur AE2) | — | patron 9 `blankslate` → 1 `compressed_slate` |
| Câble ME y66 | ouest : 8169→8165 z7987, x8165 jusqu'à z7989, montée ; est : 8170-8171 z7985, x8171 jusqu'à z7989 | — |

- **Débit mesuré** : 9 720 LP en 305 s = **32 LP/s** (405 LP / 250 ticks, `end_prediction` ×2,25). 1 ardoise compressée = 9 000 LP ≈ 4 min 40 cuve vide ; 1re en 81 s cuve pleine, 2e en ~210 s.
- **Arrêts vus** : cuve à 9 720 = sacrificateur arrêté (pas de place pour 405) ; sous ~1 334 LP = fournisseur fermé, reprise seule.
- Chunk x8160-8175 z7984-7999 **forcé par le joueur** (27/12). **Marche de loin vérifiée** (27/12) : à 187 blocs (z8176), 6 min, ardoises produites et commande avancée ; le câble par z7978-7983 n'a pas gêné.
- **Agrandir** : runes de sacrifice sur l'autel (28 = 123 LP/s, calculé ; recette avec orbe de magicien, au ME).

## Mode d'emploi

- **Jamais de dague** (joueur, 27/12).
- **Retirer l'objet de l'autel perd la progression** (bus compris). Cuve vide avec objet posé : la progression recule.
- Clé `sanguine_networks:wrench` : accroupi sur l'autel, puis accroupi sur le sacrificateur. Sans accroupir, l'autel avale la clé.
- Comparateur : BM rafraîchit ses voisins directs toutes les secondes ; ne pas intercaler de bloc entre l'autel et le premier.
