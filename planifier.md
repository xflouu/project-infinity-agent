# Planifier (session chef)

Lu par la chef avant d'écrire un plan. Un plan = un fichier `plans/<lot>.md`, déplacé dans les archives, hors du projet, une fois l'étape contrôlée et l'utile reporté dans les fiches.

**Avant d'écrire une recette dans un plan** : vérifier `remove_recipes.js` et `pi_recipes`. Lire seulement le jar a déjà donné un plan faux (table avancée).

### Contenu obligatoire d'un plan

Copier `plans/MODELE.md` et remplir toutes ses parties. Un verrou refuse de lancer une étape dont le plan n'a pas au moins 3 voies comparées, une usine décrite, une commande de contrôle, la liste des gestes manuels, la case de la maquette, l'agrandissement prévu et ce qu'il faut démonter.

- **Quantité** : elle sert à dimensionner l'usine, jamais de but. « Il en faut 2 » donne une usine qui en refait, pas 2 exemplaires faits à la main.
- **Geste manuel** : admis seulement pour poser les blocs, ou pour une raison de sécurité écrite (dose du réacteur). « Trop long » ou « besoin unique » se demande au joueur.
- **Lot trop gros** : le découper par morceaux d'usine qui marchent chacun seuls, pas en « à la main d'abord, automatisation plus tard ».
- **Objets requis** : dépliés jusqu'aux matières de base (câble intelligent → câble couvert → laine), voie la plus rapide pour chacun (règle 25).
- **Contrôle de la chef** : cases à relire et commande de contrôle. Pas de lot suivant sans ce contrôle.

### Où chercher les voies

1. `pi_recipes` par résultat et par ingrédient, si le jeu est ouvert.
2. `grep` de l'identifiant dans **tout** `kubejs/server_scripts`, tous paliers de multiblocs compris : la recette du crusher T1.5 (64 cobblestones → 64 blackstones) avait été ratée.
3. Les machines des mods sans recette visible au craft : appareils Thermal, Industrial Foregoing, Botany Pots, HNN, tamis, Mystical Agriculture.
4. Internet, pour les designs.

### Relecture d'un plan

1. Les 26 règles sont-elles respectées ?
2. Tous les câbles sont-ils à y66, avec le sol refermé au-dessus ?
3. Le tracé est-il le plus court ? Réutilise-t-il un câble existant ? Y a-t-il une boucle, un doublon ou un bout mort ?
4. La machine peut-elle toucher le câble existant, pour éviter d'en poser ?
5. La face choisie marche-t-elle (vérifiée en jeu, sinon à tester avant) ?
6. Les chunks sont-ils forcés ? Le débit et l'énergie suffisent-ils ? Y a-t-il un arrêt au seuil ?
7. La case est-elle celle de la maquette ? Peut-on ajouter un exemplaire ou monter de palier sans rien démonter ? Les allées restent-elles libres, et l'ancienne installation est-elle retirée ?
8. Que perd-on si un bloc tombe ? Dans quel ordre travailler pour qu'il n'y ait jamais de trou sous une pièce ?
9. Une seule commande au ME refait-elle le produit ? Suivre chaque étape de l'usine : qui apporte l'entrée, qui range la sortie ?
10. La voie retenue est-elle vraiment la meilleure du tableau, débit et automatisation compris ?

## Méthode : dès qu'on a besoin d'une ressource

À suivre dans l'ordre, pour n'importe quelle ressource.

1. **Le vrai besoin.** À quoi sert-elle ? Peut-on obtenir directement le produit final, ou une autre ressource qui la remplace ?
2. **La quantité.** Combien maintenant, combien pour les 2 prochains paliers, besoin unique ou continu ? Débit visé = quantité ÷ temps disponible × 2.
3. **L'existant.** Stock ME, usine qui la produit déjà, simple patron à ajouter, palier à monter ?
   **Supprimer le problème avant de le compenser** : changer de dimension, de biome, de hauteur ou de réglage suffit-il ? Regarder ce que permet déjà la base (portails, chunks forcés, Flux sans fil).
4. **Les mods possibles.** Lister toutes les sources du pack :
   - minerai ou poudre : Auto Sieve, Void Miner, Mystical Agriculture / Essenceforge ;
   - plante ou bois : Botany Pots, Mystical Agriculture, Industrial Foregoing, Thermal ;
   - drop de mob : HNN, Woot, Mystical Agriculture / Essenceforge ;
   - fluide ou gaz : Water Condenser, Fire Attuned, Mekanism, Industrial Foregoing ;
   - objet fabriqué : AE2, usines Mekanism, multiblocs Masterful Machinery ;
   - puis chercher dans JEI les recettes propres au pack.
5. **La comparaison.** Vrais chiffres des recettes et configs, puis designs sur internet. Critères : débit, énergie, coût, ingrédients accessibles **maintenant**, place et TPS, améliorations possibles, réutilisation pour d'autres ressources.
6. **Le choix.** La meilleure option accessible aujourd'hui, et celle qui la remplacera plus tard, avec le palier qui la débloque.
7. **Le test.** Un exemplaire, débit mesuré. Nombre à poser = débit visé ÷ débit mesuré, arrondi au-dessus. Vérifier l'énergie et les entrées.
8. **L'intégration AE2.** Entrée dans le ME, limite, trop-plein, sous-produits, patrons dérivés, stock mini au ME Requester.
9. **Le suivi.** Noter l'usine (position, entrées, sorties, débit, date), puis l'améliorer ou la remplacer à chaque audit.

## Feu vert avant un mod

On n'ouvre un mod que si les 5 cases sont cochées :

- [ ] **Simulation AE2** : encoder les patrons de l'objet visé, lancer la commande sans la valider. L'écran liste tout ce qui manque.
- [ ] **Chaque ressource manquante a une source automatique**, pas seulement un stock.
- [ ] **Le stock couvre 2 fois** la première usine complète du mod.
- [ ] **L'énergie libre vaut 2 fois** la consommation de cette usine.
- [ ] **Les anciennes usines sont au palier maximum accessible** (audit ci-dessous).

Stocks de base à viser, qui sont mes propositions et non des chiffres du pack :

| Ressource | Avant les mods de la phase 3 | Avant la phase 5 | Avant la phase 6 |
|---|---|---|---|
| Fer, cuivre, or, redstone | 10 000 | 100 000 | 1 M |
| Osmium, étain, plomb, nickel, argent, quartz | 5 000 | 50 000 | 500 000 |
| Diamant, émeraude, lapis, certus, fluix | 2 000 | 20 000 | 250 000 |
| Pierre, gravier, sable | 50 000 | 500 000 | 5 M |
| Processeurs AE2, de chaque | 256 | 4 000 | 50 000 |

## Audit des usines

**Quand** : à chaque palier débloqué, avant chaque nouveau mod, et dès qu'un stock baisse.

1. Relever le stock de chaque ressource, attendre 5 minutes, relever encore : on obtient le débit réel.
2. Débit négatif, ou inférieur au double du besoin : l'usine est à améliorer.
3. Ordre : **palier supérieur**, puis **améliorations internes** (vitesse, efficacité, cartes), puis **deuxième exemplaire**.
4. Vérifier ce qui l'alimente (eau, lave, énergie, bus) : un goulot se déplace toujours.
5. Revérifier l'énergie, puis noter la date et le débit.

| Usine | Paliers | Ce qui débloque la suite |
|---|---|---|
| Auto Sieve | T1 → T4 : 1, 8, 80, 1 280 gravier/s | citrinetine, amethystine, crimson dragonstone |
| Auto Crusher | T1 → T3 : 20, 160, 2 560 gravier/s | T2 azurine et usines Absolute, T3 crimson dragonstone et usines Infinite |
| Fire Attuned | T1 → T2 : 32 000 puis 160 000 mB de lave par cycle | blocs `avaritia:neutron` |
| Water Condenser | T1 → T3 | supremium gemstone, puis better gold |
| Essenceforge | T1 → T4 | T2 imperium, T3 insanium et lingots Botanical Extra, T4 blocs d'Infinity 8 |
| Mechanical Empowerer | T1 → T2 | blocs d'Infinity 4 |
| Void Miner | T1 → T8 au moins | cristal du palier précédent |
| SolarFlux | sp_6 → Draconic, puis Void T7 et plus | dragon breath, œufs de dragon, cœurs Draconic |
| Machines Mekanism | Basic → Ultimate + améliorations de vitesse | circuits et alliages |
| AE2 | assembleurs, cartes, co-processeurs, stockage de craft | processeurs |
| Botany Pots | plus de pots, meilleur sol | bois, blé |

