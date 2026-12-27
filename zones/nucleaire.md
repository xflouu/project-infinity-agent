# Module Nucléaire (x8264-8270 z7876-7894)

> **Contrôlé sur la carte : oui, le 26/12/2026** (construction, puis relu par la chef : 36 blocs conformes). **Chunk non chargé depuis la base** : lire depuis le bout de l'avenue, 8195,68,7980.

## Accès (y67, au-dessus du vide, élargi le 26/12, relu case par case)

Avenue x8191-8199 de z7893 à z7975 ; pont x8200-8263 z7893-7895 ; arrivée x8264-8268 z7893-7895 ; accès x8266-8268 z7883-7892 ; plate-forme 7×7 x8264-8270 z7876-7882. Briques de pierre ; les anciennes lampes de glowstone restent sur la ligne d'origine (x8195, z7894, x8267). Câbles du quartier : à passer à y66, dessous. Aimant allumé pour travailler ici.

## Réacteur à fission : x8266-8268 y68-71 z7878-7880 (formé, éteint, sans combustible, sodium chargé ; 5 mB de déchets)

| Quoi | Position |
|---|---|
| Assemblage combustible | 8267,69,7879 |
| Barre de contrôle | 8267,70,7879 |
| Port ouest, sodium | 8266,69,7879, entrée |
| Port est, future dose | 8268,69,7879, entrée |
| Port sud | 8267,69,7880, **output coolant** |
| Port nord | 8267,69,7878, entrée |
| 30 casings | le reste de la coque |

- Activé une fois le 26/12 (5 mB) : pic ~166 °C, 0 % de dégâts, 51 838 mB de sodium chauffés. Combustion en ~2,5 s. Aucun réservoir autour.
- Dose : réservoir posé en 8269,69,7879, sortie vers l'ouest, puis repris.
- Statistiques : 34 000 J/K, surface 6 m², rendement d'ébullition 1,0, max 1 mB/t, **limite 0,1 mB/t**.
- Champ « Set Rate Limit » : saisie refusée avant le mod 1.5.2, à réessayer seulement sur demande du joueur.
- Mode d'un port : configurator, accroupi + `use_on` ; cycle entrée → output waste → output coolant. Entrée = cadre vert d'eau.
- Aucun tuyau ni câble (seulement les 2 entangloporteurs). Ne pas casser après activation (déchets).

## Sodium et sodium surchauffé (entangloporteurs privés, montés et testés le 26/12)

- 8265,69,7879 (`sodium`) contre le port ouest : gaz face est (port) en sortie + éjection.
- 8267,69,7881 (`shs`) contre le port sud : gaz face nord (port) en entrée.
- Toutes les autres faces sur « rien » (bouton « effacer » en bas à droite de l'écran de faces, onglet par onglet : un entangloporteur neuf a des faces actives).
- **La chaleur restante d'une dose chauffe le sodium sans combustible** (~5 J/mB : à 100 °C, ~500 000 mB restants). 64 000 mB chauffés en quelques minutes le 26/12, ensuite ~1 mB/t = le débit de la tour. Seulement chunk chargé (joueur près du réacteur).

## Tenue antiradiation (demande du joueur, 27/12)

**Avant tout travail dans ce quartier ou avec un gaz radioactif, porter les 4 pièces Mekanism** : `hazmat_mask`, `hazmat_gown`, `hazmat_pants`, `hazmat_boots`. Vérifier avec `pi_inventory` (armure). Pas complète : ne pas commencer.

**Grand réacteur** (pas construit). Prêt depuis le 27/12 (S2) :
- Plancher briques y67 x8271-8281 z7872-7890, sauf 8271,67,7873 (montée du câble).
- Câble ME sous le sol : y66 x8194 z7894-7951, z7894 jusqu'à x8267, x8267 jusqu'à z7882, z7882 jusqu'à x8271, puis nord jusqu'à z7873 ; montée 8271,67-69 ; rangée y69 z7873 x8272-8279. ME testé ici (interface servie, retirée).
- Chunks x8192-8271 z7872-7951 **non forcés** (le test a marché joueur sur place).

Grand réacteur : alimentation par le ME autorisée par paliers, conditions dans `plans/antimatiere.md`. Ce qui suit vaut pour le petit.

## Sécurité, avant toute nouvelle combustion (calculé, confirmé le 26/12 : pic ~166 °C)

- 1 mB de combustible = +29,4 °C. Dégâts à 927 °C, soit ~30 mB sans refroidissement. **Dose : 5 mB, jamais plus de 10**, dans un réservoir porté à la main. Ni tube, ni fournisseur, ni ME.
- Sodium chargé avant le combustible, dose relue dans le réacteur, écran ouvert, SCRAM à 180 °C ou au moindre dégât. Pas de 2e dose au-dessus de 50 °C, ni après une annonce de redémarrage.
