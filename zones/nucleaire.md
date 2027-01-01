# Module Nucléaire (x8264-8281 z7872-7894)

> **Contrôlé sur la carte : oui** (réacteur, poste des pastilles et plancher le 01/01). Chunks du petit réacteur et du câble forcés ; **pas ceux du grand réacteur**.
>
> **RADIATION ACTIVE sur le serveur** (prouvé le 01/01) : les QE et le réservoir basique refusent déchets nucléaires et combustible usé. Casser un bloc qui en contient contamine. Hazmat obligatoire.

**Avant tout travail ici** : les 4 `mekanism:hazmat_*` (`pi_inventory`).

## Accès (y67, au-dessus du vide)

Avenue x8191-8199 jusqu'à z7975 ; pont x8200-8263 z7893-7895 ; accès x8266-8268 z7883-7892 ; plate-forme x8264-8270 z7876-7882. Briques, câbles à y66. Aimant allumé.

## Grand réacteur (formé, **arrêté** le 01/01, déchets 183 820 mB = 44 %) : x8272-8278 y68-74 z7876-7882

52 assemblages (max 52 mB/t), limite 0,1. Ports : 3 au sud 8274-8276,70,7882 (réfrigérant vers turbine) ; déchets 8275,69,7876 ; toit 8274 et 8276,74,7878 ; eau 8272,70,7879 ; combustible 8278,69,7879 (**bus d'export** sur le câble 8279,69,7879, face ouest : fuel, 4 vitesse, redstone « avec signal », suit la brique B). Adaptateurs A / T / L : 8278,70,7879 / 70,7877 / 71,7879. Plancher y67 x8271-8281 z7872-7890, câble ME y69 z7873 x8272-8279.

## Ordinateur et fils (S6) : x8279-8281 z7876-7884

Coupures réussies à sec (31/12). **Répéteur** 8280,70,7878 : sans lui le signal T ne coupe pas, ne pas retirer.
- Ordinateur `reacteur` 8281,70,7879 (bouton dessus), `startup.lua`. Comparateur 8280,70,7879, brique B 8279,70,7879, levier 8280,70,7881.
- Modems : ordinateur (face nord), L (8279,71,7879), valve turbine (8279,70,7884). Casser l'ordinateur fait tomber son modem.
- Eau : bus d'export (4 accélérations) 8271,70,7879, câble y69 x8271.
- Câble du combustible : y66 x8271 → z7890 → x8279, montée z7883, jusqu'à 8279,69,7879.
- Accès : brique provisoire 8281,68,7883 ; nord du comparateur : passerelle provisoire x8282 y69 z7876-7882, puis la retirer.
- Saisie : clic sur le terminal (`pi_ui`), `text` de 110 caractères au plus, touche 257.

**Éclairage** : pont et plate-forme ont du glowstone dans le sol ; ajouté en 8272,67,7874, 8280,67,7882, 8280,67,7889, 8273,67,7890. Abri de briques retiré. Toits non éclairés.
Marche : 1 mB/t = 109 °C, 4 = 137, 8 = 173 (tenu 10 min), 22 = 302. Changer de palier : Ctrl+T, `set palier N`, `startup`, bouton.
Électricité : base non chargée, la prise ne reçoit que ~637 000 FE/t, soit ~12 mB/t soutenus ; au-delà la turbine se remplit et le programme bride à 0,1 ou coupe.

## Turbine (formée, à sec) : x8272-8278 y68-82 z7883-7889

18 pales, 5 bobines, 85 évents, 24 disperseurs, 20 condenseurs, mode « Idle » (ne pas changer). Vapeur 8274-8276,70,7883 ; énergie 8278,70,7886 avec prise de flux 8279,70,7886 (priorité 100) ; lecture 8278,70,7884. Eau : 26 tuyaux ultimes (x8273-8277 z7882 y79-80, puis x8274 et 8276 vers le toit du réacteur). 2e module à x+16.

## Poste des pastilles

y69 z7875, d'ouest en est : QE `dechets`, tube (bras côté QE resté en « Push »), centrifugeuse, chambre Pu, réservoir basique, chambre Po, QE `po`. Fournisseurs bloquants 8277 (Pu) et 8279 (Po) en y69 z7874.
- **Les QE ne prennent rien** (radiation) : le SNA de la mining dimension ne reçoit rien, pas de polonium. Refaire le SNA au réacteur = décision du joueur.
- **Réservoir 8278 inutile** : le combustible usé reste dans la chambre Pu (2 000 mB, pleine). Il faut un `mekanism:radioactive_waste_barrel` (fabricable au ME).
- Pu : patron posé en 8277 (1 poudre + 1 000 mB eau), requester 3 ligne 200 par 16 **décochée**. 10 pastilles au ME (sorties à la main). **Pas automatique** : tant que le tonneau manque et qu'il reste 2 000 mB d'eau dans la chambre (le fournisseur bloquant ne pousse rien).
- Chambre Po : eau pleine et 2 poudres dedans.
- Accès : faces nord sous les fournisseurs (les retirer pour ouvrir) ; face sud de la chambre Po : retirer la brique 8279,69,7876 et des briques provisoires x8282 y69. Les retirer après.

## Petit réacteur : x8266-8268 y68-71 z7878-7880 (« Active », sans combustible : fait le `shs` à la demande)

> Contrôlé 01/01 : 31 °C, dégâts 0 %, tonneau de déchets vide.

Ports y69 : 8266 sodium entrée, 8268 combustible, sud output coolant, **nord output waste** → tonneau de déchets 8267,69,7877. Limite 0,1 mB/t. Ne pas casser.
- Sodium : entangloporteurs 8265,69,7879 (`sodium`, sortie est) et 8267,69,7881 (`shs`, entrée nord).
- Retour `shs` : entangloporteur 8269,68,7879 (`shs` privé ; gaz : dessus « sortie » + éjection, reste « rien ») → fournisseur 8269,69,7879 → ME. Câble ME 8270,69,7879.
- Fournisseur : bloquant, verrou « jusqu'au retour du résultat », **patron 5 mB → 20 B posé** (ne pas mettre 40 B). Prouvé le 01/01.

**Sécurité** : 1 mB = +29,4 °C, dégâts à 927 °C. Dose 5 mB (10 au plus). `shs` seulement au-dessus de 100 °C. Anomalie : retirer le patron, SCRAM.
