# Pièges et modes d'emploi des outils

## Mouvement et clics

- `sneak` ne tient pas en marchant : `press sneak` avant `use_on`.
- **Bloc orientable** (répéteur…) : le serveur garde la direction de la marche. `pi_do` `look` (yaw), `wait` 30, `use_on`, depuis le bon côté.

- **Attente longue** : pas de `sleep` hors jeu (mort le 31/12) : `pi_do wait` dans `pi_run`.
- Après une mort : terminal, aimant, Deep Learner en Curios (157,52).
- Bus AE2 : `look`, `press use` **sans relâcher**.

## Au-dessus du vide

- Aimant (curios ; règle 23) : `pi_use` en main pour basculer.
- Enfermé (multibloc) : retirer 2 verres. Tombé sous le sol : `/skyblock home`.
- Pas de `pi_collect` près d'un trou. Sur un objet inaccessible, il bloque la file : `pi_cancel`. Pas de pièce rare au-dessus d'un trou.
- Infinity Wand : un clic sur la face verticale du bord copie la rangée alignée du **même bloc**. Semer d'abord avec `pi_place`.

- Jetpack « E: OFF » : ne rattrape rien. Dans le vide : `/skyblock home` aussitôt.

- **Tube posé au-dessus du vide** : on marche dessus (y66,7) sans pouvoir remonter → brique à côté en y66, y monter, la retirer. Contre une machine à écran, partir du plancher et remonter le tube.

## AE2

- Terminal sans fil : 101,62 = vue ; 101,81 = type. Autre vue = 0 partout : remettre. Seau + clic sur le fluide = plein.
- Stocks : `pi_ae_stock {ids:[...]}`. Recherche : 25 caractères.
- **Avoir un objet** : `pi_ae_get {items:[{id,count}], wait_s}` commande ce qui manque puis prend. « NOT all arrived » : ne pas recommander. Objet rare : d'abord `pi_ae_craft` `dry`.
- Prédictions HNN (même id) : chercher par nom au terminal, `pi_ui` 129+18×colonne, 31.
- `pi_ae_*` : terminal hors de Curios. Façades : au curseur.
- Poser le **câble avant la pièce**. `pi_place` refuse câbles et pièces : `pi_use {x,y,z,face,item}` sur le voisin.
- Pièce sur une face déjà reliée : retirer le voisin d'abord.
- Cellule filtrée neuve : y ranger 1 de chaque objet.
- **Établi à cellules** : filtre par `pi_ui` 141+18×colonne, 31+18×rangée, objet au curseur ; cellule en case 0.
- **Bus avec carte redstone** : ignore la redstone par défaut (2 clics, relire).
- Émetteur sur le câble du bus : ignoré ; câble voisin + ancre.
- Filtre fluide : clic **droit** au seau. Import de fluide sans carte vitesse : très lent.
- Émetteur neuf : il émet **au-dessus** du seuil. Pour « en dessous du seuil » : torche éteinte. Tester l'arrêt **et** la reprise.
- Requester : commande coincée = autres lignes bloquées (annuler au CPU ; décocher déverrouille en fin de lot).
- Contre un contrôleur ou un port, s'accroupir pour poser, sinon l'écran s'ouvre.
- Bus d'import contre un creuset : lave détruite.


## Crafts et patrons

- **Craft en série** (grille sans fil) : cases 43-51 (clic droit), `pi_ui` 295,96 par craft, 252,72 vide.
- `pi_place` pose depuis le sol jusqu'à y72 (déplacement seul) ; un bloc qui tombe par un trou du sol est perdu.
- `pi_craft` : `use_table` pour les recettes 3×3 ; il refuse la grille 2×2.
- Case résultat : `pi_ui`, pas `pi_click`.
- Encoder, traitement : cliquer par `pi_ui` objet au curseur ; dose de fluide : clic milieu, en seaux.
- Encoder une machine Mekanism **hors de la barre rapide** (elle s'y recharge, le patron garde l'énergie).
- Patron encodé non retiré : écrasé par le suivant.
- Un patron reposé en case résultat recharge sa grille (correction).

- « no pattern » à stock 0 : `pi_ui` 101,61 jusqu'à la vue « craftable » (stored → craftable → all), puis **remettre « stored » (2 clics)** : en « craftable », `pi_ae_stock` lit 0 et `pi_ae_get` dit « none in stock ».
- Avant « Cancel » (`widget` 1), choisir le CPU (`pi_ui` 48,34…) et relire l'image.
- JEI (recopie la recherche AE2) ignore les clics de `pi_ui`.
- Dropper face bas : bloc provisoire au-dessus, joueur à z+1,34, pitch -46, `press use`.
- Socle ou Empowerer : `open`/`use` y pose l'objet en main.

- Encodeur : dose 1 depuis une pile = clic droit ; seau d'eau au curseur = 1 000 mB.
- Fournisseur ME : le shift-clic envoie le patron dans le **retour** ; poser par `click_slot` (cases 36+).
- Modular Routers : filtre **en liste noire par défaut** (carré noir) ; le passer en blanc. Liste noire = il aspire tout.
- « NOT started » avec ingrédients présents : CPU tous pris (CPU → Cancel all crafting).
- Encodeur : pas de `widget` pour les onglets.
- Encodage par script (écran ÷ 2) : `pi_click` l'objet, clic case (craft 142+18c, 87+18l ; traitement 150+18c, 86+18l, sortie 234,86), reclic ; Encode 271,101 ; attendre 10 ; patron en case 164 (shift). Vérifier au dry.

## Machines

- Tonneau à déchets radioactifs : n'accepte un gaz que **par le dessus**.
- Barre de mana (baguette) sombre et teintée = **pleine** ; vide = grise. Lire les pixels.
- Inventaire plein : les blocs cassés restent au sol, `pi_ae_get` échoue.
- Sous un étage de blocs on reste coincé : rouvrir une case pour sortir.


- Pompe électrique Mekanism : courant par sa face arrière seulement.
- Mode d'un tuyau / port de réacteur : `look`, `press sneak` ×6, `press use` down, `sneak`, `use` up (`use_on` ouvre l'écran). Port caché : retirer le tube.

- **Flux** : point neuf = 800 000 FE/t, le limiter tout de suite (clic champ, `text` « 8000 », touche 257). Cassé, il **garde sa limite** : la lire avant.
- Transporteur : « Current color » = corps touché, « Connection type changed » = bras touché (à lire dans `pi_events`). Un mineur ne pousse rien, il faut « Pull ».
- Entangloporteur neuf : effacer chaque onglet de faces.
- Chambre de pression : le sens d'une interface dépend du regard à la pose ; clé certus pour la tourner (entrée : coche verte ; sortie : « Exporting »).
- `mbtool` : sneak + use au ciel = écran ; viser le dessus sous le centre.
- Multibloc : un port de plus à la place d'un cadre le casse.
- Multibloc `mm` : palier changé, **reposer le contrôleur**, sinon il attend sans rien faire.

- Encodeur, effacer : 194,76 (traitement 202,76). Substitution 204,76 : obligatoire si un objet s'use (cristal), sinon commande bloquée.
- Matrice : champ de recherche en 155,42.
- Machine Mekanism : onglet améliorations 312,56, puis shift-clic de la pile (jusqu'à 16).

## Lecture du jeu

- Terminal AE2 : un clic sur une ligne du réseau passe par `pi_ui` (coordonnées) ; `pi_click` n'atteint pas AE2.
- `pi_mine` choisit l’outil (marteau : ranger les autres).
- Ultimine `shapeless` prend tout le filon : `pi_map` d'abord.
- `pi_blocks` grid : `limit` 100.
- `pi_run` : 200 appels, 300 s. Fermer tout écran avant `pi_ae_get` : le texte tapé peut faire marcher le personnage (chute, 27/12).

- Filtre d'un bus : le vider curseur vide.
- **Bus d'import sans filtre** : il reprend aussi les fluides de la machine.
- Filtre : émetteur 270,76, bus 140,31. `pi_ae_bus` prend la 1re pile du même id (NBT : corriger).
- Requester : objet **avant** le nombre (`widget`, `text`, 257).
- Pièce AE2 cachée : `use_on` avec la face l'ouvre. Conflit Polymorph : non cliquable.
- Fournisseur qui ne pousse rien : la face de la machine n'est pas en « entrée ».
- Câble/point sous le sol sans casser : `pi_use {x,y:67,z,face:'down',item}` pose en y66 (relire). Près d'un trou, pose sous la dalle visée.
- Fournisseur bloquant : un fluide resté dans la machine le bloque.
- Patron : quantité 2 = pile de 2 au curseur, un clic gauche ; ou clic milieu sur la case → écran « Select Amount », `text`, touche 257.
- « Cancel all » annule aussi les requesters.
- Autel de sang : ne pas manger en le visant (le pain s'y pose et bloque tout).
- Une ligne de requester qui ne commande pas alors que le plan est bon : CPU en mode « joueur seulement ».
- Fournisseur bloquant : amorcé par un bus d'eau, il reste bloqué ; vider avec autant d'intrants que de seaux.
- Miner un `cable_bus` emporte **toutes ses pièces** : avant, `pi_use` face par face pour voir s'il porte déjà un bus.
- Bus de fluide AE2 à 4 cartes : ~48 seaux/s. Le juger au stock du ME, pas au port.
