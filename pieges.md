# Pièges et modes d'emploi des outils

## Mouvement et clics

- `press left/right` fait **marcher de côté**. Clic gauche : `attack`, clic droit : `use`.
- `press` ignore `ticks`, la touche reste enfoncée : `down:true`, `wait`, `down:false` dans le même `pi_do`.
- `{type:'attack'}` va vers l'entité la plus proche et la tape. Pour un bloc : `{type:'mine'}`.
- Un changement de dimension annule le `pi_run` en cours.
- `sneak` ne tient pas en marchant ; `press sneak` juste avant `use_on`.
- L'agent ne peut pas allumer le jetpack.
- `pi_move` long près du bord nord du module Chimie (z8043) : il a contourné par z8042 et est tombé (`/skyblock home`). Aller par l'avenue x8194, en étapes courtes.
- Terminal ouvert de loin, bloc en main : il se pose. Tenir le disassembler.

## Au-dessus du vide

- Aimant (`simplemagnets:advancedmagnet`, emplacement curios) allumé avant le premier bloc cassé, éteint ensuite près des machines qui utilisent des objets au sol. `pi_use` dessus en main pour basculer.
- Pas de `pi_collect` près d'un trou. Sur un objet inaccessible, il bloque la file : `pi_cancel`. Pas de pièce rare au-dessus d'un trou.
- Infinity Wand : un clic sur la face verticale du bord copie toute la rangée alignée du **même bloc** (s'arrête à une lampe ou une face occupée ; `face` marche sans la voir). Semer d'abord avec `pi_place`.

## AE2

- Terminal laissé en vue **fluides** : tous les objets lisent 0. Remettre (bouton 101,81).
- **Lire des stocks** : `pi_ae_stock {ids:[...]}`, une seule ouverture. Champ de recherche : 25 caractères.
- **Avoir un objet** : `pi_ae_get {items:[{id,count}], wait_s}` commande ce qui manque puis prend. « NOT all arrived » : ne pas recommander. Objet rare : d'abord `pi_ae_craft` `dry`.
- `pi_ae_craft` échoue aussi quand les CPU sont pris : ce n'est pas toujours un ingrédient.
- `pi_ae_take` et `pi_ae_stock` confondent les prédictions HNN (même id) : chercher par nom dans le terminal et prendre par `pi_ui` 129+18 × colonne, 31. `count: 0` en prend 1.
- `pi_ae_take` ne trouve pas les façades : les prendre au curseur dans le terminal.
- Poser le **câble avant la pièce**. `pi_place` refuse câbles et pièces : `pi_use {x,y,z,face,item}` sur le voisin.
- Une pièce ne se pose pas sur une face déjà reliée : retirer le voisin, poser, remettre.
- **Cellule filtrée neuve** : AE2 ne la préfère que si elle **contient déjà** l'objet : y ranger 1 de chaque filtre (cellules concurrentes sorties). Remplissage = ordre des cases.
- **Établi à cellules** : filtre par `pi_ui` 141+18×colonne, 31+18×rangée, objet au curseur ; cellule en case 0.
- **Bus avec carte redstone** : il ignore la redstone par défaut. 2 clics sur le bouton, torche allumée = actif avec signal. Le relire à l'écran, sinon rien ne s'arrête au seuil.
- Un bus ignore un émetteur posé sur **son câble** : câble voisin, émetteur tourné vers lui, ancre entre les deux.
- Filtre fluide : clic **droit** avec le seau. Import de fluide sans carte de vitesse : très lent.
- Émetteur neuf : il émet **au-dessus** du seuil. Pour « en dessous du seuil » : torche éteinte. Tester l'arrêt **et** la reprise.
- « Device Online » : viser la pièce ou le câble avec `look` en décimales, puis capture.
- Charger : terminal en main, il y entre.
- Requester : commande coincée = autres lignes bloquées (annuler au CPU). Décocher une ligne la déverrouille à la fin de son lot.
- Jamais deux groupes de contrôleurs reliés en même temps : le réseau s'arrête.
- Un inscriber ne se connecte pas par sa face avant.
- Contre un contrôleur ou un port, s'accroupir pour poser, sinon l'écran s'ouvre.
- Un bus d'import collé à un creuset détruit la lave.
- Plan de formation : le régler sur « lâcher les objets ».

## Crafts et patrons

- **Craft en série** (grille du terminal sans fil) : 1 objet par case 43-51 (clic droit), `pi_ui` 295,96 par craft (résultat au curseur, poser par 64), `pi_ui` 252,72 vide.
- `pi_place` pose depuis le sol jusqu'à y72 (déplacement seul) ; un bloc qui tombe par un trou du sol est perdu.
- `pi_craft` : `use_table` pour les recettes 3×3 ; il refuse la grille 2×2.
- Case résultat : `pi_ui`, pas `pi_click`.
- Encoder : boutons par texte (Encode, Clear, Processing). Grille : `pi_click` n'y pose rien, cliquer par `pi_ui` en 142+18 × colonne, 87+18 × rangée, objet au curseur. Résultat en case 164 avec shift. Dose de fluide : clic milieu, en seaux.
- Encoder avec un objet **hors de la barre rapide** : une machine Mekanism s'y recharge et le patron garde cette énergie.
- Patron encodé non retiré : écrasé par le suivant.
- Poser un patron encodé dans la case résultat recharge sa grille : on peut le corriger.
- Sortie encore inexistante : encoder avec une sortie factice, commander, rentrer l'objet factice au ME, puis réécrire le patron (JEI hors d'atteinte de `pi_ui`).

- « Device Online » ment parfois. Isolement : interface ME contre le câble, objet commun en config ; rien n'arrive = isolé.
- Socle (display stand) ou Empowerer : `pi_open`/`use` avec un objet en main l'y pose (terminal sans fil compris).

## Machines

- **Lave** : viser le centre du sol de la case, puis relire en y+1.
- Terminal : 3e bouton de gauche = type (objets, fluides, tout) ; seau au curseur + clic sur le fluide le remplit.

- Cellule AE2 : tooltip du drive en retard.
- Pompe électrique Mekanism : courant par sa face arrière seulement.
- Mode d'un tuyau Mekanism : accroupi + **vrai** clic droit sur le bras. Un seul `pi_do` sans `wait` : `look`, `press sneak` ×6, `press use` down, `press sneak`, `press use` up.
- Une machine sortie du ME peut garder ses fluides.
- Seaux : puiser à l'île (8194,67,8194), pas sous les pompes.

- **Flux Networks** : un point neuf est à 800 000 FE/t, le limiter tout de suite (clic sur le champ, `text` « 8000 », touche 257). Un point cassé **garde sa limite** : lire avant d'effacer des zéros.
- Contrôleur de flux 8201,68,8191 : Connexions 199,29 ; Statistiques 217,29.
- Transporteur : « Current color » = corps touché, « Connection type changed » = bras touché (à lire dans `pi_events`). Un mineur ne pousse rien, il faut « Pull ».
- Entangloporteur neuf : faces déjà actives, effacer chaque onglet. `pi_ui text` écrit dans les champs Mekanism après un clic dessus.
- Chambre de pression : le sens d'une interface dépend du regard à la pose ; clé certus pour la tourner (entrée : coche verte ; sortie : « Exporting »).
- Tuyaux `flowline` : ils ne prennent pas l'eau d'une pompe Mekanism.
- Multibuilder (`mbtool:mbtool`) : sneak + use vers le ciel pour l'écran (Ignore Collisions widget 2) ; viser le dessus du bloc sous le centre.
- Multibloc : un port de plus à la place d'un cadre le casse.
- Multibloc `mm` : palier changé, **reposer le contrôleur**, sinon il attend sans rien faire.

- Pour avoir en main un objet que le ME reprend aussitôt (poudre → fonderie) : « Eject: off » (config des faces), produire, prendre, remettre « on ». Puis commander par patron.
- Encodeur : effacer la grille 3×3 = `pi_ui` 194,76 (traitement : 198,72).
- Machine Mekanism : onglet améliorations 312,56, puis shift-clic de la pile (jusqu'à 16).

## Lecture du jeu

- Contenu d'une machine (gaz, mB, objets) : la regarder (`look`) et prendre une capture, l'infobulle Jade dit tout.
- Terminal AE2 : un clic sur une ligne du réseau passe par `pi_ui` (coordonnées) ; `pi_click` n'atteint pas AE2.
- `pi_mine` choisit son outil : pour un marteau, ranger disassembler et pioche.
- Ultimine `shapeless` prend tout le filon connecté : vérifier avec `pi_map` d'abord.
- `pi_run` : 200 appels, 3 captures, 4 000 caractères, 300 s. Regrouper lectures et boucles, ne renvoyer que l'utile.

- Filtre fantôme d'un bus AE2 : `pi_click` ne le vide pas ; cliquer par `pi_ui` sur la case (curseur vide).
- **Bus d'import sans filtre** : il reprend aussi les fluides de la machine.
- Requester : pour un nombre, `pi_ui widget`, puis clic sur le champ, `text`, touche 257.
- Câble sous le sol : debout sur la dalle voisine, casser, `pi_use` sur la face du câble précédent, reposer.
