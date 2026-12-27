# Ferme de goo (x8163-8174 z8062-8079)

> **Posée et testée le 27/12** (fer, diamant, éclipse ; arrêts vus, goo morte et revenue seule). Chimie module 2, lot sud. Sol pierre lisse y67, câbles y66.

**Chunk forcé** (27/12, point 8172,66,8070 sous le sol) : marche de loin vue (celestigem 9→16, ferricore 12→32, joueur au réacteur).
**Tomber** : un trou de montée (1×1) suffit ; posé sur le câble on ne remonte pas (`/skyblock home`). Se tenir en z8070-8072 ou z8078, x8164 ou x8172.

## En place

| Quoi | Position | Réglage |
|---|---|---|
| `gooblock_tier4` | 8168,69,8074 | rien dessous |
| Clicker T1 | 8168,69,8075 | face nord (vers la goo) ; garde jusqu'à 64 `sculk` |
| Bus d'export | 8168,69,8076 face nord | filtre `sculk` |
| Plan d'annihilation (bleu) | 8169,68,8074 et 8167,68,8074, face haute | |
| Plan de formation actif fer | 8170,69,8074 face ouest | `iron_block` |
| Plan de formation actif diamant | 8166,69,8074 face est | `diamond_block` |
| Toggle bus (rouge) | 8170,66,8073 et 8166,66,8073, face sud | |
| Émetteur fer | 8171,66,8073 face ouest | `raw_ferricore`, 32, torche éteinte |
| Émetteur diamant | 8165,66,8073 face est | `celestigem`, 16, torche éteinte |
| Storage bus (bleu) | 8169,66,8075 face sud → interface 8169,66,8076 | filtre `raw_ferricore` + `celestigem` |
| Fibre de quartz | 8167,66,8075 face sud | alimente le bleu |
| Câbles | blanc = principal ; rouge = plans de formation, relié par le fluix 8169,66,8071 ; bleu = récolte ; fluix z8062 x8171-8175 | |

Hors zone : requester 3 en 8190,70,8093 (`iron_block` 4/4, `diamond_block` 4/4, `sculk` 8/1, `plastic` 64/16). `raw_ferricore` → lingot : patron au four 8208,68,8045. Clicker, disjoncteurs T1/T2 : matrice.

## Pièges

- Cliquer un `sculk` sur une goo **vivante** pose un bloc au-dessus. Une goo neuve est déjà vivante.
- La mort puis relance n'est pas vue à l'écran : déduite du stock du clicker (37 → 35) avec la récolte qui continue.
- Le filtre du storage bus empêche l'annihilation de reprendre les blocs de fer et de diamant : le poser **avant** un nouveau plan d'annihilation.
- Un requester posé en 8183,69,8093 reste « Device Offline ».
- **Écho** : 3 au ME le 27/12. Le clicker en a absorbé (~35 `sculk` d'avance, ~350 conversions). Source : tamis T3 n° 2, arrêté tant que l'azure silver ≥ 2 048. Une goo T4 neuve en demande 18.

## Éclipse (face nord, testée le 27/12)

| Quoi | Position | Réglage |
|---|---|---|
| Cible | 8168,69,8073 | `netherite_block` → `raw_eclipsealloy_ore` (~4 min), 4 bruts par bloc |
| Plan d'annihilation | 8168,68,8073, face haute | |
| Plan de formation actif | 8168,69,8072 face sud | `netherite_block` ; câbles rouges 8168,67-69,8072 |
| Toggle bus | 8168,66,8072, face haute | |
| Émetteur | 8168,66,8071 face sud (câble blanc) | `raw_eclipsealloy`, 16, torche éteinte ; arrêt à 19 vu, reprise à 15 vue |

- Storage bus bleu : filtre `raw_ferricore` + `celestigem` + `raw_eclipsealloy`.
- Four 8208,68,8045 : patron brut → `eclipsealloy_ingot`. Requester 3 : `netherite_block` 4/4, `eclipsealloy_ingot` 4/4.
- Coût : 1 bloc (36 débris + 36 or) pour 4 lingots.
- Le `sculk` en 8168,70,8074 est posé par le clicker : normal, le laisser.
