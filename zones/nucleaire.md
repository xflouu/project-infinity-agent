# Module Nucléaire (x8264-8281 z7872-7894)

> **Contrôlé sur la carte : oui** (pastilles, SPS le 01/01). Chunks forcés (`plans/chunks.md`).
>
> **RADIATION ACTIVE** : QE et réservoir basique refusent déchets et combustible usé ; casser un bloc qui en contient contamine.

**Avant tout travail** : les 4 `mekanism:hazmat_*`.

## Accès (y67, au-dessus du vide)

Pont x8200-8263 z7893-7895 ; accès x8266-8268 ; plate-forme x8264-8270 z7876-7882. Câbles y66.

## Grand réacteur (formé, **en marche au palier 52** depuis le 01/01 : 577 °C, dégâts 0 %, 10 min stables) : x8272-8278 y68-74 z7876-7882

52 assemblages (max 52 mB/t), limite 0,1. Ports : 3 au sud 8274-8276,70,7882 (réfrigérant vers turbine) ; déchets 8275,69,7876 ; toit 8274 et 8276,74,7878 ; eau 8272,70,7879 ; combustible 8278,69,7879 (**bus d'export** sur le câble 8279,69,7879, face ouest : fuel, 4 vitesse, redstone « avec signal », suit la brique B). Adaptateurs A/T/L : 8278,70,7879 / 70,7877 / 71,7879. Plancher y67 x8271-8281 z7872-7890, câble ME y69 z7873 x8272-8279.

## Ordinateur et fils (S6) : x8279-8281 z7876-7884

**Répéteur** 8280,70,7878 : sans lui le signal T ne coupe pas, ne pas retirer.
- Ordinateur `reacteur` 8281,70,7879 (bouton dessus), `startup.lua`. Comparateur 8280,70,7879, brique B 8279,70,7879, levier 8280,70,7881.
- Modems : ordinateur (nord), L 8279,71,7879, turbine 8279,70,7884. Casser l'ordinateur fait tomber le sien.
- Eau : bus d'export 8271,70,7879. Combustible : câble y66 x8271 → z7890 → x8279.
- Accès : brique-marche 8281,68,7883, monter sur x8281 ; bouton depuis 8281,70,7880 (araignées).
- Saisie : `pi_ui` sur le terminal, 110 caractères au plus, touche 257.

Burn baissé si déchets > 60 %.
**« startup.lua:7: compare nil »** : modem de L (8279,71,7879) déconnecté ; clic droit face ouest, `reboot`, bouton.
**Burn réel = demande électrique** (règle `elec`), sous le palier. Après un redémarrage : « ARRET : demarrage » jusqu'au bouton (8281,71,7879).
Marche : 24 mB/t = 320 °C, 36 = 430, 52 = 577. Changer de palier : bouton « Stop » de l'écran (widget 3), `set palier N`, `startup`, bouton. État lu sur le boîtier 8278,70,7878.

## Turbine (formée) : x8272-8278 y68-82 z7883-7889

18 pales, 5 bobines, mode « Idle » (ne pas changer). Vapeur 8274-8276,70,7883 ; prise de flux 8279,70,7886 (priorité 100) ; eau z7882 y79-80. 2e module à x+16.

## Poste des pastilles (en marche le 01/01)

y69 z7875, d'ouest en est : tube 8275, centrifugeuse 8276, chambre Pu 8277, tube 8278 **posé sur le tonneau** (8278,68), chambre Po 8279, SNA 8280 (avant à l'ouest), tube 8281. Fournisseurs bloquants 8277 (Pu) et 8279 (Po) en y69 z7874, un patron chacun.
- Déchets vers les SNA : tube 8275 → z7874 en y71.
- **Le tonneau à déchets ne prend que par le dessus.** Il reçoit le combustible usé des deux chambres (13 931 mB lus, il en tient 512 000). Ne rien casser ici : tubes, chambres et tonneau contiennent des déchets.
- SNA de jour seulement.
- **Requester 3 (01/01) : Po décoché (il prendrait les déchets du SPS), Pu 80 par 16, `sps_casing` 4 par 4.**
- Accès nord : briques provisoires y67 x8270 z7872-7875 (reposées le 01/01, à garder). **Pas en 8278,68,7874** (coincé). Trajet à pied depuis la base : (8199,7894)→(8262,7894)→(8267,7884)→(8269,7878) ; vers l’ordinateur : (8270,7880)→(8271,7882)→(8271,7890)→(8280,7890)→(8280,7885)→(8281,70,7880).

## SPS (formé, **en marche** le 01/01) : x8264-8270 y68-74 z7906-7912

- Antimatière : 124 mB au ME le 02/01 (1 000 partis en pastille). Cellule 1k : drive 8185 case 7.
- Port Po 8267,69,7906 ; port **sortie** 8265,71,7906 → interface 8265,71,7905 ; port énergie 8270,71,7909 (bobine 8269,71,7909) ; flux point 8271,71,7909 : **2 200 000, priorité -10** (la base passe avant).
- **SNA 2** 8280,71,7873 : en marche de jour, mode redstone « sans signal ».
- **Émetteur** 8279,71,7873 face est (câbles 8279,70-71) : seuil 999 999 999 999, **sans filtre**, n'émet pas. Reste : mettre l'antimatière en filtre (glisser depuis JEI, geste joueur) et seuil 2 300.
- **Tube Po** (ne pas casser) : SNA 2 → 8282,71-66,7872 → x8280 → z7888 → x8272 → z7904 → 8267,69,7905.
- Câble ME : 8271,66,7890 → sud, y65 en z7903-7905, fin 8265,65,7905 puis montée en x8265 jusqu'à y70.

## Petit réacteur : x8266-8268 y68-71 z7878-7880 (« Active », sans combustible : fait le `shs` à la demande)

> Contrôlé 01/01 : 31 °C, dégâts 0 %.

Ports y69 : 8266 sodium, 8268 combustible, sud coolant, **nord waste** → tonneau 8267,69,7877. Limite 0,1 mB/t. Fixe.
- Entangloporteurs : `sodium` 8265,69,7879, `shs` 8267,69,7881 ; retour 8269,68,7879 → fournisseur 8269,69,7879 → ME.
- Fournisseur bloquant, verrouillé jusqu'au retour, **patron 5 mB → 20 B** (pas 40 B).

**Sécurité** : 1 mB = +29,4 °C, dégâts à 927 °C. Dose 5 mB (10 au plus). `shs` seulement au-dessus de 100 °C. Anomalie : retirer le patron, SCRAM.
