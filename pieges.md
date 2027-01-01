# Pièges et modes d'emploi des outils

## Mouvement et clics

- `press` ignore `ticks` : `down`, `wait`, `down:false` dans un `pi_do`.
- `attack` tape l'entité la plus proche ; un bloc : `{type:'mine'}`.
- `sneak` ne tient pas en marchant : `press sneak` avant `use_on`.
- **Bloc orientable** (répéteur…) : le serveur garde la direction de la marche. `pi_do` `look` (yaw), `wait` 30, `use_on`, depuis le bon côté.

- **Attente longue** : jamais de `sleep` sans appel au jeu (mort par phantom le 31/12) : boucler `pi_do wait` dans `pi_run`.
- Après une mort : terminal et aimant dans l'écran Curios (bouton 157,52).

- Bus AE2 : `pi_do` `look`, `press use` **sans relâcher** (sinon l'écran se referme).

## Au-dessus du vide

- Aimant (curios ; règle 23) : `pi_use` en main pour basculer.
- Pas de `pi_collect` près d'un trou. Sur un objet inaccessible, il bloque la file : `pi_cancel`. Pas de pièce rare au-dessus d'un trou.
- Infinity Wand : un clic sur la face verticale du bord copie toute la rangée alignée du **même bloc** (s'arrête à une lampe ou une face occupée ; `face` marche sans la voir). Semer d'abord avec `pi_place`.

## AE2

- Terminal sans fil : 101,62 = vue (tout/stock/**fabricable**) ; 101,81 = type (objets, **fluides**, tout). Autre vue = 0 partout : remettre. Seau au curseur + clic sur le fluide = plein.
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
- Deux groupes de contrôleurs reliés : réseau arrêté.
- Un inscriber ne se connecte pas par sa face avant.
- Contre un contrôleur ou un port, s'accroupir pour poser, sinon l'écran s'ouvre.
- Bus d'import contre un creuset : lave détruite.

- `pi_ae_stock` : id faux = 0.

## Crafts et patrons

- **Craft en série** (grille sans fil) : cases 43-51 (clic droit), `pi_ui` 295,96 par craft, 252,72 vide.
- `pi_place` pose depuis le sol jusqu'à y72 (déplacement seul) ; un bloc qui tombe par un trou du sol est perdu.
- `pi_craft` : `use_table` pour les recettes 3×3 ; il refuse la grille 2×2.
- Case résultat : `pi_ui`, pas `pi_click`.
- Encoder, traitement : cliquer par `pi_ui` objet au curseur ; dose de fluide : clic milieu, en seaux.
- Encoder avec un objet **hors de la barre rapide** : une machine Mekanism s'y recharge et le patron garde cette énergie.
- Patron encodé non retiré : écrasé par le suivant.
- Un patron reposé en case résultat recharge sa grille (correction).
- Sortie inexistante : `recherches.md`.

- « no pattern » partout : terminal en vue « stock », `pi_ui` 101,61.
- Dropper face bas : bloc provisoire au-dessus, joueur à z+1,34, pitch -46, `press use`.
- Socle ou Empowerer : `open`/`use` y pose l'objet en main.

- Terminal d'encodage, case fantôme : prendre l'objet par `click_slot` (cases de `pi_screen`), cliquer la case par `pi_ui`, reposer. Effacer d'abord (202,76).
- Fournisseur ME : le shift-clic envoie le patron dans le **retour** ; poser par `click_slot` (cases 36+).
- Modular Routers : filtre **en liste noire par défaut** (carré noir) ; le passer en blanc. Liste noire = il aspire tout.
- « NOT started » avec ingrédients présents : CPU tous pris (CPU → Cancel all crafting).
- `pi_ae_craft` dry dit parfois « no pattern » à tort : confirmer par `pi_ae_get`. Encodeur : pas de `widget` pour les onglets.
- Encodage par script : `pi_ui` en coordonnées écran ÷ 2 ; `click_slot` l'objet, clic case (142+18c, 87+18l), reclic ; Encode 271,101 ; attendre 10 ; patron en case 164 (shift). Vérifier au dry.

## Machines

- Apothicaire automatisé : commander **1 fleur à la fois** (`zones/magie.md`).
- Barre de mana (baguette) sombre et teintée = **pleine** ; vide = grise. Lire les pixels.
- Inventaire plein : les blocs cassés restent au sol, `pi_ae_get` échoue.
- Sous un étage de blocs on reste coincé : rouvrir une case pour sortir.

- Lave : viser le centre du sol de la case, puis relire en y+1.

- Pompe électrique Mekanism : courant par sa face arrière seulement.
- Mode d'un tuyau / port de réacteur : `look`, `press sneak` ×6, `press use` down, `sneak`, `use` up (`use_on` ouvre l'écran). Port caché : retirer le tube.

- **Flux** : point neuf = 800 000 FE/t, le limiter tout de suite (clic champ, `text` « 8000 », touche 257). Cassé, il **garde sa limite** : la lire avant.
- Contrôleur de flux 8201,68,8191.
- Transporteur : « Current color » = corps touché, « Connection type changed » = bras touché (à lire dans `pi_events`). Un mineur ne pousse rien, il faut « Pull ».
- Entangloporteur neuf : effacer chaque onglet de faces.
- Chambre de pression : le sens d'une interface dépend du regard à la pose ; clé certus pour la tourner (entrée : coche verte ; sortie : « Exporting »).
- `mbtool` : sneak + use au ciel = écran ; viser le dessus sous le centre.
- Multibloc : un port de plus à la place d'un cadre le casse.
- Multibloc `mm` : palier changé, **reposer le contrôleur**, sinon il attend sans rien faire.

- Objet repris aussitôt par le ME : « Eject: off » (faces), produire, prendre, remettre « on ».
- Encodeur, effacer : 194,76 (traitement 202,76). Substitution 204,76 : obligatoire si un objet s'use (cristal), sinon commande bloquée.
- Matrice : champ de recherche en 155,42.
- Machine Mekanism : onglet améliorations 312,56, puis shift-clic de la pile (jusqu'à 16).

## Lecture du jeu

- Terminal AE2 : un clic sur une ligne du réseau passe par `pi_ui` (coordonnées) ; `pi_click` n'atteint pas AE2.
- `pi_mine` choisit l’outil : pour un marteau, ranger disassembler et pioche.
- Ultimine `shapeless` prend tout le filon : `pi_map` d'abord.
- `pi_blocks` grid : `limit` 100.
- `pi_run` : 200 appels, 3 captures, 300 s. Fermer tout écran avant `pi_ae_get` : le texte tapé peut faire marcher le personnage (chute, 27/12).

- Filtre fantôme d'un bus AE2 : `pi_click` ne le vide pas ; cliquer par `pi_ui` sur la case (curseur vide).
- **Bus d'import sans filtre** : il reprend aussi les fluides de la machine.
- Requester, nombres : objet **avant**, puis `pi_ui widget`, `text`, touche 257.
- Pièce AE2 cachée : `use_on` avec la face l'ouvre. Conflit Polymorph : non cliquable.
- Fournisseur qui ne pousse rien : la face de la machine n'est pas en « entrée ».
- Câble/point sous le sol sans casser : `pi_use {x,y:67,z,face:'down',item}` pose en y66 (relire). Près d'un trou, pose sous la dalle visée.
- Fournisseur bloquant : un fluide resté dans la machine le bloque.
- Patron : quantité 2 = pile de 2 au curseur, un clic gauche.
- Vide, on boucle (y200) : `pi_cancel`, `look` le sol, `press forward` ~14 ticks ; manger.
- `pi_*` « fetch failed » : mod dans « Project Infinity 0.1 - IA » seulement.
- Fournisseur bloquant : amorcer la machine par un bus d'eau le bloque ensuite ; vider avec autant d'intrants que de seaux.
