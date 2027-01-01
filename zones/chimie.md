# Module Chimie (x8175-8190 z8043-8081)
> **Contrôlé : 27/12** ; z8051 le 01/01.
Chunks z8032-8079 forcés.
## Radiance : z8051
y68 x8176→8180 : enrichissement, oxydeur, compresseur, enrichissement, infuseur. Fournisseurs z8052 (8180 avancé : bloc atomique S, enrichie D).
- Faces : « E/S » + éjection, latérales « rien ». Uranium : four 8208.
## Rangée z8044
- y68 : manufactory 8176, infuseurs 8183/8186, Alloyer 8182, inscribers 8187-8189 ; flux 8175,68,8043.
- **Bronze** : infuseur 8178 ; **obsidienne raffinée** : compresseur à l'osmium 8180 (27/12). Fournisseurs y69, montées z8045. Bus 8178 (étain, `tin_dust`) et 8180 (osmium), faces nord.
- Alliages : fournisseur avancé 8186,69.
- **Alloyer** 8182,68,8044, fournisseur avancé 8182,69 : fluix, `dark_steel_ingot` (obsidienne S ; fer, poudre de charbon D), `end_steel_ingot` (obsidienne S ; dark steel, end stone D). 8 vitesse + 4 énergie (31/12).
- Infuseur 8186 bloqué : DUMP à 283,112.
## Cristaux : z8056 (27/12, `*_crystal_block`)
y68 : case de conversion 8176, reconstructeur 8178 vers l'ouest (31/12 : + émeraude → `emeradic_crystal_block`, filtres du plan de formation et du storage bus ajoutés), point de flux 8179 (1 000). 
- « Deactivation », sans redstone.
- A (z8055) : fournisseur 8176,68,8054 → interface pièce (face N) → plan de formation. B (z8057) : annihilation → storage bus → interface 8176,68,8058. Matrice : charbon en bloc, restonia, void → 9.
- Quartz fibres : 8177,68,8055 et 8057.
## Diamatine renforcée : Empowerer 8184,68,8056 (27/12, `empowered_diamatine_crystal`)
Storage bus sous les socles : 8181,z8056 teinture bleu clair ; 8187,z8056 et 8184,z8053 boule d'argile ; 8184,z8059 bloc d'argile. Centre : bus sous l'Empowerer filtré bloc de diamatine. ~25 s le bloc. 31/12 : + **émeraldique renforcée** (bloc émeraldique au centre ; colorant vert clair, `grass`, pousse de chêne, slimeball ajoutés aux 4 bus).
- Sous-réseau isolé y66 (x8183-8187, z8053-8059), ligne principale en y65 ; fibre 8183,66,8056.
- Fournisseur 8186,68,8052 (bloquant) → pièce interface sur 8186,68,8053. Retour : bus d'import 8183,68,8056.
## Pression : x8176-8182 y68-70 z8066-8069 (autonome, 27/12, `advanced_table`)
- Valve 8180,69,8067 (**2 `volume_upgrade`**) ; entrée 8181,69,8066 ; sortie 8182,69,8067 → interface 8183 ; compresseur 8178,69,8067 (`security_upgrade`). Fournisseur 8181,69,8065.
- Coupure 4,0 bar : manomètre (tube 8179) → 8 poudres → **pierre lisse 8177,68,8067**.
- Bus 8178,68,8067 : `wooden_shovel` (patron en matrice), cartes fabrication + redstone « sans signal ». Pelle non empilable : une seule d'avance, +0,04 bar.
- **Jamais retirer une `volume_upgrade` sous pression**. Jamais de charbon.

## HDPE : z8073 (27/12, `mekanism:hdpe_sheet`, ~280/h)
y69 : séparateur 8177 (H2 à l'est « idle », O2 à l'ouest « dumping excess »), chambre A 8178, condenseur 8179, chambre B 8180. Flux points y68 à 100 000. Faces avant = sud.
- Vitesse + énergie : 16+16 (A, B), 8+8 (autres).
- A : entrée H2 ouest, eau dessus, objets sud (E/S + éjection), éthène est + nord. B : O2 dessus, éthène liquide ouest, objets sud.
- Surplus : 8178,69,8072.
- Eau : y70 z8075 puis 8179,70,8074-8073 (**jamais au-dessus d'un fournisseur**). O2 : tube 8176,69-71,8073 puis y71 jusqu'en 8180.
- Fournisseurs (bloquants) 8178 et 8180,69,8074 ; montées z8075. Plaque : enrichissement 8176,68,8051. Requester 2 : 256 par 16.
## Sodium : tour d'évaporation (26/12, en marche)
- Tour x8185-8188 y68-71 z8071-8074 (contrôleur 8186,69,8071) ; ~0,9 mB/t de jour.
- Saumure 8189,69,8073 → séparateur 8189,69,8074 → réservoir 8190 → entangloporteur 8190,68,8074 (`sodium`) → réacteur.
- Eau : source 8189,67,8079, pompe 8189,68,8079.
## Alliage thermonucléaire : z8051, x8181-8184 (`thermonuclear_alloy_block`)
y68 : 8181 usine d'infusion, 8182 chambre B, 8183 chambre A. Fournisseurs z8052 (8181 avancé : bloc de radiance S, enrichies D), points de flux z8050 à 100 000, montées y67 sous les fournisseurs.
- Faces (avant = sud) : E/S + éj. en sortie ; usine : dessous « extra » ; A, B : fluide et objets en entrée.
- `shs` : patron au petit réacteur (`zones/nucleaire.md`).
- **01/01** : 1 bloc en ~30 s, 8 en ~3 min 30, sans geste. Usine d'infusion Ultimate, 16 vitesse + 16 énergie (A, B aussi) ; points de flux z8050 et 8184,z8052 à 100 000.
## Combustible : z8076-8079 (27/12, ~50 000 mB/min ; **jamais au réacteur**)
**Pas de sol en z8082-8084**.
Y68 z8077-8079 : usine à yellow cake 8184, centrifugeuse 8180,z8077 (6 vitesse + 4 énergie, « sans signal »), interface 8180,z8076, énergie y69 z8078, eau y69 z8079.
Bus (2 cartes) : soufre 8176,z8077 sud (requester 2 : 2 048 par 64) ; fluorite 8179,z8077 sud ; yellow cake 8182,z8078 ouest et 8181,z8079 ouest ; lingots 8184,z8077 sud (carte redstone, « sans signal »).
- Arrêts : émetteurs 8183 (yellow cake ≥ 4 096) et 8179,68,8077 est (combustible ≥ 2 000 B).

