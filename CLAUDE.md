# Project Infinity

Partie Minecraft de l'utilisateur sur le modpack Project Infinity 0.1 (Forge 1.20.1). Répondre en français.

## La mémoire : chaque information a une seule place

| Fichier | Contenu | Qui le lit au démarrage |
|---|---|---|
| `ETAT.md` | où on en est, décisions, chantiers, liste des fiches | tout le monde |
| `zones/<zone>.md` | positions, réglages, pièges d'une zone | seulement les zones de l'étape |
| `plans/<lot>.md` | le plan du lot en cours | la session de ce lot |
| `regles.md`, `pieges.md` | règles du jeu, modes d'emploi des outils | la session d'étape ; la chef lit `regles.md` |
| `recherches.md` | recettes et voies déjà trouvées | avant toute recherche dans le pack |
| `planifier.md`, `progression.md` | méthode de plan, long terme | la chef |

**Anciennes notes** : dans `C:/Users/Ethan/Documents/Project Infinity - archives/`, hors du projet. Elles sont périmées : ne pas les lire ni les citer. S'il manque une information, la lire en jeu ou dans le pack.
**Fiabilité** : chaque fiche dit en tête si elle a été contrôlée sur la carte, et quand. Une session qui contrôle une zone met cette ligne à jour.
**Écrire** : remplacer la ligne périmée, ne jamais ajouter « remplace ce qui précède ». Pas de récit de session. Dire ce qui est vérifié en jeu, calculé ou supposé.
**Tailles maximales** : `ETAT.md` 6 000 caractères, une fiche de zone 5 000, `pieges.md` 8 000, `recherches.md` 10 000. Au-delà, raccourcir avant de finir.
**`pi_memory`** : ne plus lire la liste complète ni y écrire de notes, les fiches la remplacent. `op: find` reste utile pour trouver un objet dans les coffres.

## Quand l'utilisateur dit « reprends »

1. Lire `ETAT.md`, `regles.md`, `pieges.md`, le plan du lot et ses fiches de zone. Rien d'autre d'office.
2. Si le jeu est ouvert : `pi_observe`, puis contrôler sur la carte les cases que l'étape va toucher (agent `controleur`). En cas d'écart, le jeu a raison : corriger la fiche.
3. Dire en quelques lignes où on en est et la prochaine action, puis la continuer.

## Toujours

- **TRÈS IMPORTANT, demande du joueur : vraiment automatiser.** On construit des usines qui refont l'objet seules, on ne fabrique pas une quantité à la main. Rien n'est « fini » tant qu'une commande au ME n'a pas abouti sans aucun geste. Détail en tête de `regles.md`.
- **TRÈS IMPORTANT aussi : une base propre et facile à agrandir**, même pour une machine provisoire. Emplacement de la maquette, rangées alignées, rien qui traîne, place prévue pour la suite.
- Appliquer `regles.md`. Le plus efficace gagne, du bâton à l'Infinity.
- Décider sur les vrais chiffres du pack, puis chercher de meilleurs designs sur internet.
- Avant de chercher une recette : `recherches.md`. Après l'avoir trouvée : y ajouter une ligne.
- **Agents** (`.claude/agents/`), pour les sessions d'étape (pas pour la chef), à lancer avec l'outil Agent sans redemander à l'utilisateur, qui les a voulus pour garder les sessions légères :
  - `chercheur` : toute recherche dans le pack ou sur internet que `recherches.md` ne règle pas. La session colle ensuite sa ligne dans `recherches.md`.
  - `controleur` : comparer une fiche ou un plan avec la carte. Pour une ou deux positions, un `pi_blocks` direct suffit. Attendre sa réponse avant de casser ou de poser dans la zone.
- **Objets du ME** : `pi_ae_get`, qui prend et fabrique ce qui manque.
- Pour les boucles et les lectures répétées, un seul `pi_run` qui ne renvoie que l'utile.
- Après chaque étape : `ETAT.md`, les fiches de zone touchées et le résultat dans le plan.

## Enchaîner les sessions : une session chef, une session par étape

L'application refuse qu'une session lancée par une autre en démarre une troisième. Une seule session, la **chef**, démarre donc toutes les autres.

### Session chef

C'est celle où l'utilisateur écrit « enchaîne » (ou une demande équivalente). Par ce mot, il demande une session séparée par étape, l'une après l'autre, sans lui redemander.

1. Lire `ETAT.md`, `regles.md`, `planifier.md`, et `progression.md` pour choisir la suite. Ne pas jouer.
2. Obtenir `plans/<lot>.md`, rempli d'après `plans/MODELE.md`, avec la fiche de zone et `maquette-base/plan.js`. **Lot simple** : la chef l'écrit. **Nouvelle usine ou voies à comparer** : lancer d'abord une « session d'étude » (mêmes réglages que l'étape 3, consigne commençant par « Tu es une session d'étude »), qui cherche avec `chercheur`, compare, écrit le plan et ne touche pas au jeu. La chef le relit avec `planifier.md`, puis lance l'étape.
3. Démarrer la session d'étape dans ce dossier (`start_session`, `initiation` « user_asked », contexte « fresh », `use_worktree` false, **`model` `claude-sonnet-5-6`** : le joueur veut Sonnet pour toutes les sessions d'étape, `effort` « medium »). Un verrou (`.claude/hooks/sonnet.mjs`) refuse tout autre modèle, et tout plan sans comparaison ou sans usine : corriger, puis relancer, sans demander. Consigne courte : « Tu es une session d'étape : reprends », le chemin du plan, les fiches à lire, l'identifiant `local_…` de la chef. Ne pas recopier le plan dans la consigne. Donner le lien, puis finir le tour.
4. Quand la session a fini : contrôler le résultat sur la carte **soi-même** (`pi_run` + `pi_blocks`), relire `ETAT.md` et les fiches touchées (justes, à la bonne taille), reporter l'utile dans les fiches, déplacer le plan dans les archives, puis démarrer la suivante.
   **Tout faire dans ce même tour, sans lancer d'agent** : l'application n'accepte un démarrage que dans le tour qui suit un message du joueur ou la fin d'une session d'étape. La réponse d'un agent ouvre un autre tour, où le démarrage est refusé. La chef cherche donc elle-même, ou fait chercher par la session d'étape.
5. **Une seule session d'étape à la fois** : une seule session pilote le personnage.
6. Si une session d'étape demande comment obtenir un objet : chercher soi-même dans le pack, répondre par `SendMessage`, noter la voie dans `recherches.md`.
7. **La chef ne s'arrête pas d'elle-même**, ni après un nombre d'étapes, ni après un résumé automatique : le joueur veut que ça continue pendant qu'il dort. Tout ce qui compte est dans les fichiers. Après un résumé, relire `CLAUDE.md`, `ETAT.md` et `planifier.md`, puis continuer.
8. **Étape échouée, ou décision du joueur attendue** : la noter dans `ETAT.md`, laisser ce lot de côté et lancer un autre lot qui n'en dépend pas. Ne jamais décider à sa place.

S'arrêter et prévenir l'utilisateur seulement si deux étapes de suite échouent, si aucun lot indépendant ne reste, si le personnage ou la base est en danger, s'il a dit de s'arrêter, ou si le démarrage est refusé. Dans ce dernier cas, donner le message exact et ne pas contourner le refus.

### Session d'étape

Elle fait un lot, puis s'arrête. Le lot est fini quand la commande de contrôle du plan aboutit sans geste ; sinon, le rapport dit « pas fini ». Elle s'arrête aussi avant la fin si le contexte devient trop lourd : conversation déjà résumée une fois, ou beaucoup de cartes et d'inventaires lus.

- **Le jeu contredit le plan** : s'arrêter et le noter, ne pas improviser.
- **Objet manquant** : `recherches.md`, puis `chercheur`, puis la règle 25. Sans voie sous 15 minutes, demander à la chef.

À la fin :
1. Contrôle du lot sur la carte par l'agent `controleur`, résultat dans le plan. Point stable : aucune tâche en cours, aucune interface ouverte, personnage en sécurité, aimant éteint.
2. Mettre à jour les fiches touchées, `ETAT.md`, `recherches.md` et le résultat du plan.
3. Rapport court : étape finie ou non, prochaine action, ce qui n'est pas vérifié, décision attendue.
4. **Ne démarrer aucune session et ne plus toucher au jeu.**

### Session ouverte directement avec « reprends »

Elle joue l'étape comme une session d'étape. À la fin, elle dit à l'utilisateur d'écrire « enchaîne » dans une session pour continuer automatiquement.

## Où trouver les chiffres

Instance : `C:/Users/Ethan/AppData/Roaming/PrismLauncher/instances/Project Infinity 0.1/minecraft` (à lire, ne pas modifier)

- Recettes du pack : `kubejs/server_scripts`, dont `remove_recipes.js` pour les recettes retirées
- Multiblocs : `kubejs/server_scripts/mods_recipes/masterfull_machinery`
- Texte des quêtes : `kubejs/assets/ftbquestlocalizer/lang/en_us.json`
- Énergie : `config/solarflux/panels.cfg`, `config/powah.json5`, `config/void-miners.json5`
