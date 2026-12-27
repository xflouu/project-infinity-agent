# Règles du jeu

Valables pour toutes les sessions. Reprises mot pour mot du plan, sauf les renvois de fichiers.

## LA RÈGLE LA PLUS IMPORTANTE : VRAIMENT AUTOMATISER

Demande du joueur, 26/12/2026. **Elle passe avant toutes les autres, sauf la sécurité** du personnage, de la base et du réacteur.

- **Vraiment automatisé** = une commande au ME, ou un stock minimum, refait l'objet du début à la fin, sans que personne ne touche à rien. La machine reçoit ses entrées seule, range ses sorties seule et s'arrête seule au seuil.
- **Pas automatisé** : remplir une machine à la main, porter un réservoir, cliquer pour lancer, fabriquer « juste la quantité qu'il faut », ou un patron dont un ingrédient se fait à la main.
- **Interdit** : « à la main d'abord, on automatisera plus tard », « si c'est simple », « c'est un besoin unique ». Si l'automatisation paraît impossible, chercher une autre voie, puis demander au joueur.
- **Preuve avant de dire « fini »** : passer la commande et la voir aboutir sans geste. Sinon, le rapport dit « pas fini » et cite chaque geste restant.
- **Mesurer une production : sur 5 minutes, pas 10** (joueur, 27/12/2026). Relever le stock au début et à la fin.
- **Un geste manuel découvert dans une ancienne usine** se note dans `ETAT.md` comme chantier.

## DEUXIÈME RÈGLE : UNE BASE PROPRE ET FACILE À AGRANDIR

Demande du joueur, 26/12/2026. **Elle vaut aussi pour une machine provisoire** : « ce n'est pas définitif » n'excuse rien.

- **Au bon endroit** : quartier, module et lot de la maquette (`maquette-base/plan.js`), même pour un premier exemplaire. Un écart se demande au joueur avant de poser.
- **Propre** : machines alignées dans leur rangée, câbles à y66 sous un sol refermé, allées libres. Aucun bloc, tuyau, coffre ou réservoir de chantier laissé sur place.
- **Facile à agrandir** : le plan réserve la place des prochains exemplaires et du palier suivant, et dit comment les ajouter **sans rien démonter**. On répète un même motif (machine, entrée, sortie, énergie) au bout de la rangée. Énergie et canaux AE2 sont prévus pour la rangée pleine.
- **Remplacer = démonter** : l'ancienne machine, ses câbles, ses bus et ses patrons partent dans le même lot, et le sol est refermé.
- **Preuve avant de dire « fini »** : la zone est relue sur la carte, sans reste ni trou, et la fiche dit où poser le prochain exemplaire.

## Les règles

1. **Zéro craft manuel, du bâton à l'Infinity.** On construit une usine, on ne fabrique pas une quantité (joueur, 26/12/2026 : refaire un mineur T6 demandait encore des gestes). Un lot est fini quand **une seule commande au ME refait l'objet, sans geste**. Solides, fluides et gaz intermédiaires sont stockés au ME (cellules d'objets, de fluides, de produits chimiques), les machines sont reliées par patrons et bus. Un stock rempli à la main ne compte pas.
2. **Stock mini pour tout ce qui sert souvent** (ME Requester, déjà dans le pack) : l'usine remplit les stocks quand tu ne joues pas.
3. **Chaque usine va au palier maximum accessible.** Si plusieurs améliorations sont possibles, le goulot passe en premier.
4. **L'énergie passe avant la machine.** On garde le double de la consommation prévue.
5. **Chaque ferme a une limite** (level emitter ou carte redstone), sinon elle sature le ME.
6. **Pas de nouveau mod sans ses ressources** : voir « Feu vert avant un mod » dans `planifier.md`.
7. **Chaque palier débloqué déclenche un audit** des anciennes usines.
8. **Comparer avant de construire** : au moins 3 voies par ressource, avec leur débit chiffré, dans le tableau du plan. On prend la plus pratique à automatiser parmi celles qui tiennent le débit visé. Exemple à ne plus refaire : blackstone à l'infuseur (~5,5/min) alors que l'extrudeur igné en fait 60/min sans rien consommer. Chercher aussi des designs sur internet, et refaire la comparaison à chaque audit.
9. **Une quête se fait si** elle débloque un débit, ou si sa récompense aide tout de suite.
10. **Tester petit, puis agrandir.** Un exemplaire, débit mesuré, puis on multiplie.
11. **Zéro blocage possible.** Chaque usine a une sortie pour ses sous-produits et un trop-plein (stockage limité ou poubelle).
12. **Une réserve intouchable** pour chaque ressource rare (citrinetine, nether stars, œufs de dragon) : de quoi construire le prochain palier, hors de portée de l'autocraft.
13. **L'essentiel redémarre seul.** Énergie, ME et nourriture ont une alimentation de secours.
14. **Préparer 2 paliers à l'avance.** Cristaux, drops de boss et singularités se lancent bien avant le besoin.
15. **Le temps d'attente travaille.** Avant de partir ou de dormir : lancer les gros crafts, vérifier que les stocks montent, garder les zones utiles chargées.
16. **Construire pour agrandir** (détail en tête) : une zone par usine, un sous-réseau AE2 si elle utilise beaucoup de canaux.
17. **Surveiller les TPS.** À débit égal, une grosse machine plutôt que cinquante petites ; éviter les mobs et les objets au sol.
18. **Noter chaque usine construite** : position, entrées, sorties, débit, dernier audit.
19. **Nouvelle session à chaque étape finie, ou dès que le contexte est trop lourd.** Tout noter d'abord ; la session chef démarre la suivante, une seule session pilote le jeu (détails dans `CLAUDE.md`).
20. **Commandes de retour autorisées** : l'agent peut utiliser `/skyblock home` pour rentrer à la base (délai de 3 min d'après la config). **Réparée** : elle arrive à la base (8194,67,8194), testée une fois depuis l'End le 24/12/2026. Si elle arrive quand même en Twilight Forest, près du Naga : portail 65555,4,65552, qui ramène à la base.
21. **Un plan relu avant chaque délégation** (demande du joueur, 25/12/2026). La session chef lit la carte, écrit dans `plans/` la position de chaque bloc, câble et pièce, puis le relit avec la liste « Relecture d’un plan » de `planifier.md`. La session d'étape suit ce plan ; si le jeu le contredit, elle s'arrête et le note au lieu d'improviser.
22. **Câbles sous le sol, jamais dedans ni dessus.** Sol à y67, câbles à y66. Un câble à la place d'un bloc de sol est interdit, même avec une façade. Seule la montée droite vers une machine peut dépasser.
23. **Aimant allumé dès qu'on travaille au-dessus du vide**, éteint ensuite près des machines qui utilisent des objets au sol. Vérifier son état avant le premier bloc cassé. Il aide, il ne garantit rien : ne jamais casser une pièce rare au-dessus d'un trou.
24. **Tout objet récurrent est automatisé** : câbles et tuyaux (Mekanism, AE2, Flux), pots, tiroirs, blocs de construction, bois de chaque essence utile en Botany Pot. Si une session fabrique le même objet une 2e fois à la main, elle encode son patron ou le note comme chantier.
25. **Le chemin d'obtention le plus efficace, avant d'agir** (demande du joueur, 25/12/2026 : tondre un seul mouton pendant 45 min, plus jamais). Dès qu'un objet manque, suivre « Objet manquant : trouver le meilleur chemin » avant d'en récolter ou d'en fabriquer un seul.
26. **La maquette décide de l'emplacement** (détail en tête). Tout décalage dans une rangée se dit en tête du rapport.

### Objet manquant : trouver le meilleur chemin

1. **Chiffrer** : quantité manquante, puis temps estimé = quantité ÷ débit mesuré sur un court essai (1 à 2 min au plus).
2. **Moins de 5 min au total** : le faire, sans chercher plus loin.
3. **Plus de 5 min, ou geste répété à la main** (tondre, miner, attendre une repousse) : **s'arrêter et comparer au moins 3 voies** en temps total, préparation comprise. Où chercher :
   - stock du ME et coffres connus (`pi_memory` find) ;
   - recettes par **résultat et par ingrédient** (`pi_recipes` search, puis uses, puis get ; la recherche par nom en rate, exemple : `white_wool_from_string`) ;
   - scripts du pack : `kubejs/server_scripts`, dont `remove_recipes.js`, et `kubejs/data` ;
   - portails Gateways (`mods_recipes/gateway/add.js`), HNN (butin des modèles), tamis, Botany Pots, Mystical Agriculture, Loot Fabrication Plant, butin des monstres ;
   - un objet de remplacement, ou une construction qui en demande moins.
4. **Choisir** la voie la plus rapide au total. Si l'objet resservira, préférer celle qui s'automatise (règle 24).
5. **Pas de voie sous 15 min, ou un doute : demander à la session chef** au lieu de continuer. `SendMessage` vers la session parente (identifiant dans la consigne) : objet, quantité, débit mesuré, voies déjà écartées et pourquoi. Pendant ce temps, avancer sur un autre point de l'étape ; s'il n'y en a pas, s'arrêter à un point stable et finir par cette question.
6. **Noter** la voie retenue, son débit et les voies écartées dans `recherches.md`, pour ne pas refaire la recherche.

