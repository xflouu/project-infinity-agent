# Plan : Code Mode (`pi_run`) pour le pont Minecraft

État (2026-12-24) : **phases 1 à 4 faites, `pi_run` installé dans `piagent-bridge/`.** Il apparaît dans les nouvelles sessions seulement.

En jeu : lecture, aller-retour de 2 blocs, limite de temps, `pi_cancel`, action refusée et capture : bons. **Pas essayés en jeu : la touche Échap et les macros `pi_ae_*` / `pi_flux` à travers `pi_run`.**
Retour arrière : recopier `piagent-bridge/avant-code-mode/pi-client.mjs` et `pi-mcp.mjs` sur les fichiers du pont, puis supprimer `run.mjs` (ne pas recopier l'ancien `macros.json`).

- `node --test` dans `code-mode/` : 18/18 (avec `ORIGINAL_BRIDGE` = chemin du `pi-mcp.mjs` d'origine).
- `node mesure.mjs` (faux mod) : miner 64 : 14 → 1 appel, 7010 → 297 caractères ; 8 crafts vérifiés : 16 → 1, 4820 → 226 ; 5 coffres : 10 → 1, 7360 → 478.
- Écart au plan : le scénario « craft AE2 » est remplacé par une chaîne de crafts simples.
- Fichiers à copier en phase 4 : `run.mjs` (nouveau), `pi-client.mjs`, `pi-mcp.mjs`. `piagent-bridge/` est inchangé (`pont-original.sha256`).

## But

Un outil `pi_run` qui exécute un script JavaScript enchaînant les `pi_*`, avec boucles et conditions, et ne renvoie que le résultat utile. Moins d'allers-retours, donc moins de contexte relu.

## Règle : ne pas toucher à la session en cours

- Phases 1 à 3 dans `code-mode/` (dossier du projet), sur une **copie** du pont.
- `piagent-bridge/` reste intact : le processus déjà lancé ne verrait pas un changement, mais toute nouvelle session d'étape le chargerait.
- Aucun appel au jeu : les tests parlent à un **faux mod** (petit serveur HTTP local, port aléatoire, via `PIAGENT_URL`).

## Phase 1 : faux mod et référence

- Copier `pi-client.mjs`, `pi-mcp.mjs`, `compact.mjs`, `macros.mjs`, `macros.json`.
- Faux mod : `/v1/action`, `/v1/actions`, `/v1/events`, `/v1/task`, `/v1/inventory`, `/v1/screen`, avec réussite, échec, tâche longue et tâche annulée sur commande.
- Réponses modelées sur de vraies réponses relevées dans les sessions passées.

**Passe si** les outils actuels donnent sur le faux mod des réponses de même forme qu'en jeu.

## Phase 2 : `pi_run`

- Script lancé dans un `worker_threads`, qu'on peut tuer même sur une boucle infinie.
- Dans le script : `pi(nom, args)` et `log()`. `pi` attend la fin des tâches longues.
- Un échec d'action **arrête le script** par défaut.
- Limites : durée 5 min, 200 appels, sortie 4 000 caractères.
- La réponse dit toujours ce qui a été fait avant l'arrêt.

## Phase 3 : tests (`node --test`, hors jeu)

| Test | Attendu |
|---|---|
| Boucle « miner jusqu'à 64 » | s'arrête à 64 |
| Action refusée au milieu | arrêt, les suivantes ne partent pas |
| Tâche annulée (touche Échap) | arrêt immédiat, plus aucune action envoyée |
| Tâche longue (`running`) | attendue, pas doublée |
| Boucle infinie sans appel | worker tué à la limite |
| Plus de 200 appels | arrêt avec un message clair |
| Erreur de syntaxe ou exception | erreur lisible, serveur toujours vivant |
| `pi_cancel` pendant un script | script arrêté |
| Grosse sortie | coupée, et signalée comme coupée |
| Capture d'écran demandée | image renvoyée |
| Outils actuels | réponses identiques à la phase 1 |

Mesure : trois scénarios réels (minage, craft AE2, lecture d'inventaires) joués avec et sans `pi_run`, en comptant appels et caractères renvoyés.

**Passe si** tous les tests sont verts et qu'au moins un scénario divise les appels par deux. Sinon, on abandonne.

## Phase 4 : en jeu (avec ton feu vert)

1. Session de jeu arrêtée à un point stable.
2. Sauvegarde de `piagent-bridge/`, puis copie des fichiers.
3. Nouvelle session : lecture seule (`pi_inventory`, `pi_screen`), puis un petit déplacement, puis un test d'Échap.
4. Retour arrière : restaurer la sauvegarde et relancer la session.

## Limites

- Le worker n'est **pas un bac à sable** : le script a les droits de Node sur le PC. Ne pas mettre `pi_run` en autorisation automatique.
- Le faux mod ne prouve pas le comportement réel du jeu (latence, interfaces) : c'est le rôle de la phase 4.
- Une mise à jour du pont `piagent` peut écraser l'ajout.

## Terminal sans fil dans les raccourcis AE2 (25/12/2026)

`pi_ae_take`, `pi_ae_store` et `pi_ae_craft` ouvrent d'abord `ae2:wireless_crafting_terminal` s'il est sur le personnage ; s'il ne s'ouvre pas (hors portée, vide, non lié), ils marchent jusqu'au terminal fixe de `macros.json`. Cases du réseau : à partir de 59 sur le sans-fil, 51 sur le fixe. Installé dans `piagent-bridge/`, actif dans les nouvelles sessions seulement. Tests : `node --test macros.test.mjs` (faux terminal). **Pas encore essayé en jeu.** Retour arrière : recopier `piagent-bridge/avant-terminal-sans-fil/macros.mjs`.

## Lire plusieurs stocks d'un coup : `pi_ae_stock` (25/12/2026)

- `pi_ae_stock {ids: [...]}` ouvre le terminal une fois et regroupe les objets avec `|`. Il prend une pile puis la rend : rien ne change dans le réseau.
- Le champ de recherche d'AE2 garde **25 caractères** (lu dans le jar 15.4.12) : 2 à 3 noms courts par recherche. L'écran ne donne pas les quantités en texte : exact sous une pile, `64+` au-delà. Si tout tient en une recherche, une capture montre les montants complets.
- Corrigé au passage : `pi_ae_take` et `pi_ae_craft` cherchaient les ids longs avec un texte coupé, et pouvaient dire à tort « absent ». Ils cherchent maintenant la partie après `:`.
- Sauvegarde : `piagent-bridge/avant-stock/macros.mjs`. Tests : `code-mode/macros.test.mjs`. **Pas encore essayé en jeu.** Actif dans les sessions ouvertes après l'installation.

## Prendre, sinon fabriquer : `pi_ae_get` (26/12/2026)

- Une seule demande : lit le stock exact, commande la part manquante, attend, prend. Un objet impossible ne bloque plus les autres, pour `pi_ae_take` non plus.
- Demande `piagent` 1.5.1. Consignes du serveur corrigées : elles n'envoient plus écrire dans `pi_memory`.
- Tests : `code-mode/ae-get.test.mjs`. Essayé en jeu : 1 établi fabriqué, 2 bâtons pris, 1 objet sans patron signalé. Retour arrière : `piagent-bridge/avant-ae-get/`.
