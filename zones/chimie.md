# Module Chimie (x8175-8190 z8043-8081)

> **Contrôlé : 27/12/2026** (cristaux, Empowerer, HDPE) ; z8051, sodium, z8077-8079 le 26/12.

Chunk z8032-8063 forcé ; **z8064-8079 non confirmé**.

## Radiance : z8051 (`radiance_alloy_block`)

y68 x8176→8180 : enrichissement, oxydeur, compresseur, enrichissement, infuseur. Fournisseurs z8052 (8180 avancé : bloc atomique S, enrichie D). Flux points z8050 à 8 000. Câble ME y66 z8052.
- Avant « E/S » + éjection (oxydeur : gaz en sortie). **Latérales sur « rien »**.
- Uranium : four 8208,68,8045.

## Rangée z8044

- y68 : manufactory 8176, infuseurs 8180/8183/8186, Alloyer 8182, inscribers 8187-8189. Énergie : point de flux 8175,68,8043.
- Alliages : fournisseur avancé 8186,69.
- **Fluix** : Alloyer 8182,68,8044, fournisseur 8182,69 ; redstone au sud, certus chargé et quartz dessous ; 8 en 7 s.
- Infuseur 8186 bloqué, slime : DUMP à 283,112.

## Cristaux : z8056 (27/12, commande `*_crystal_block`, sans geste)

y68 : case de conversion 8176 (**toujours vide**, 8177 aussi), reconstructeur 8178 vers l'ouest, point de flux 8179 (1 000). Rien à l'ouest sur z8056.
- **Aucune redstone collée au reconstructeur**. Mode « Deactivation » (torche) : un tir / 5 s.
- A (z8055) : fournisseur 8176,68,8054 → interface pièce (face N) → plan de formation. B (z8057) : annihilation → storage bus → interface 8176,68,8058. Matrice : charbon en bloc, restonia, void → 9.
- Fibres de quartz 8177,68,8055 et 8057.

## Diamatine renforcée : Empowerer 8184,68,8056 (27/12, commande `empowered_diamatine_crystal`, sans geste)

Socles (points 8 000), storage bus filtré dessous : 8181,z8056 teinture bleu clair ; 8187,z8056 et 8184,z8053 boule d'argile ; 8184,z8059 bloc d'argile. Centre : bus sous l'Empowerer filtré bloc de diamatine. ~25 s le bloc.
- Sous-réseau isolé en y66 (x8183-8187, z8053-8059), passe sous la ligne principale en y65 ; fibre de quartz 8183,66,8056.
- Fournisseur 8186,68,8052 (bloquant) → pièce interface sur 8186,68,8053. Retour : bus d'import 8183,68,8056.
- Teinture : lapis → `blue_dye`, enrichissement 8176,z8051.

## Chambre de pression : x8180-8182 y68-70 z8066-8068

- Valve 8180,69,8067 ; entrée 8181,69,8066 ; sortie 8182,69,8067 (interface 8183,69,8067) ; compresseur 8178,69,8067.
- **Compresseur** 8178,69 : `security_upgrade`. Bus charbon 8178,68,8067 (face haut, actif avec signal) ; **levier 8178,68,8068 : laisser sur arrêt**. Arrêt testé.
- ~0,7 bar par charbon, pas d'arrêt à la pression : **jamais plus de 4,5**.
- Fournisseur 8181,69,8065 : `advanced_table` (4,0 bars). Rien à la main en entrée.

## HDPE : z8073 (27/12, commande `mekanism:hdpe_sheet`, sans geste, ~280/h)

y69 : séparateur 8177 (H2 à l'est « idle », O2 à l'ouest « dumping excess »), chambre A 8178, condenseur 8179, chambre B 8180. Flux points y68 à 100 000. Faces avant = sud.
- Vitesse + énergie : 16+16 dans A et B, 8+8 dans séparateur et condenseur.
- A : entrée H2 ouest, eau dessus, objets sud (E/S + éjection), éthène est + nord. B : O2 dessus, éthène liquide ouest, objets sud.
- Réservoir de surplus 8178,69,8072 (entrée face sud, « dumping excess »).
- Eau : tuyau y70 z8075, puis 8179,70,8074-8073 (**jamais au-dessus d'un fournisseur** : l'eau part au ME). O2 : tube 8176,69-71,8073 puis y71 jusqu'en 8180.
- Fournisseurs (bloquants) 8178 et 8180,69,8074 ; montées ME z8075. Plaque : enrichissement 8176,68,8051, fournisseur z8052.
- Stock : requester 2, 256 par lots de 16. Agrandir : encore 8 cartes dans séparateur et condenseur.

## Sodium : tour d'évaporation (26/12, en marche)

- Tour x8185-8188 y68-71 z8071-8074, contrôleur 8186,69,8071 ; solaire 8185,71,8071 ; valves eau 8187,70,8074, saumure 8188,69,8073. ~0,9 mB/t de jour.
- Saumure 8189,69,8073 → séparateur 8189,69,8074 → réservoir 8190 → entangloporteur 8190,68,8074 (`sodium`) → réacteur.
- Eau : source 8189,67,8079, pompe 8189,68,8079, point 8189,68,8078.

## Alliage thermonucléaire : rangée z8051, x8181-8184 (commande `thermonuclear_alloy_block`)

y68 : 8181 usine d'infusion, 8182 chambre B, 8183 chambre A. Fournisseurs z8052 (8181 avancé : bloc de radiance S, enrichies D), points de flux z8050 à 8 000, montées y67 sous les fournisseurs.
- Faces (avant = sud, le reste sur « rien ») : usine objets en entrée/sortie + éjection, dessous « extra » ; B objets en entrée/sortie + éjection, fluide et gaz en entrée ; A objets et fluide en entrée, gaz en entrée/sortie + éjection (le sodium reste dans A).
- Sodium surchauffé : entangloporteur 8185,68,8051 (privé `shs`, **sortie seule**) → interface 8185,68,8052 → ME. Rien ne va du ME au réacteur.
- A : netherite + lave + sodium surchauffé → molten ; B : radiance compressée.
- Suite : 2e chambre A, place à revoir.

## Combustible fissile : x8180-8182 z8076-8079

4 machines → interface 8181,68,8076. 1 yellow cake → 500 mB. ~495 mB au ME : **jamais au réacteur**, garder le câble 8180-8181,69,8078.

ME sans usage : y66 z8075 et x8190.
