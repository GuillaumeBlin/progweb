# Examen machine — Gestionnaire de tâches (Todo List)

**Durée : 1 h 30 — Note : /20 — code completion pré-configurée autorisée**

> [!CAUTION]
>  Vous pouvez utiliser la completion intelligente proposée dans VS Code mais **tout chat ou utilisation d'une autre IA sont FORTEMENT interdits** (cela inclut `Explain`, `Review`). **Il n'est pas autorisé également de modifier l'éditeur ou de lancer des commandes vscode**. Vous avez le droit d'utiliser l'explorer de fichiers et le deboggage disponibles dans la barre de statut à côté de **Exam Guard**. Votre activité sera surveillée et toute entorse aux conditions précédentes sera sévèrement punie :skull:.

> [!TIP]
> Pour pouvoir debugger votre code, vous pouvez lancer les services `mongodb` et `redis` en local via `docker compose -f compose.dev.yaml up` et votre code dans un `Javascript Debug Terminal` via la commande `npm run start`.

## Contexte et objectif

Vous disposez d'une application existante de gestion de tâches. Elle associe une interface **HTML/CSS/JavaScript**, une API **Node.js / Express**, une base **MongoDB avec Mongoose**, un cache **Redis** et un environnement **Docker Compose**.

Le projet est fourni avec plusieurs défauts et des fonctionnalités incomplètes. Votre mission consiste à **corriger et faire évoluer l'application existante**, sans la réécrire entièrement. La partie **front** n'est pas pleinement fonctionnelle pour l'instant mais vous avez des requêtes rest prêtes dans `client/rest.http` pour tester les exercices 1 et 2 rapidement.

Chaque tâche comporte initialement les champs `_id`, `title`, `description` et `completed`. Par la suite, vous serez amené à ajouter le champ `priority`.

## Exercice 1 — Recherches MongoDB efficaces et API REST (4 points)

> [!NOTE]
> Les fonctions `getTask(id)`, `updateTask(...)` et `removeTask(id)` du fichier `src/controllers/taskController.js` recherchent actuellement une tâche en chargeant toute la collection, puis en parcourant les résultats.

1. **Consultation (1 pt)** — Modifier `getTask(id)` pour interroger directement MongoDB sur l'identifiant demandé, sans `Task.find()` global ni boucle sur toutes les tâches.
   
2. **Modification (1 pt)** — Modifier `updateTask(...)` pour retrouver directement la tâche ciblée et enregistrer ses modifications, sans charger toute la collection.
   
3. **Suppression (1 pt)** — Modifier `removeTask(id)` pour supprimer directement la tâche ciblée, sans charger toute la collection.
   
4. **Comportement et réponses (1 pt)**
   
   a. Conserver les comportements attendus : consultation et modification renvoient la tâche concernée ; suppression renvoie une confirmation ; une tâche inexistante donne une réponse d'échec.
   
   b. Corriger si nécessaire les codes HTTP des routes de consultation et de modification (création : **201**, autre succès : **200** ; tâche inexistante : **404**, autre erreur : **400**).

> [!TIP]
> Veillez à tester votre implémentation avec des requêtes via le client rest http


## Exercice 2 — Mongoose et filtrage par priorité (3 points)

1. **Schéma (1 pt)** — Ajouter au modèle Mongoose un champ `priority` de type `String`, limité à `low`, `medium`, `high`, avec `medium` comme valeur par défaut.
   
2. **Création et modification (1 pt)**
  
   a. Permettre de définir la priorité à la création et de la modifier lors d'une mise à jour.

   b. Refuser une priorité non autorisée avec le statut HTTP **400**.
   
5. **Filtrage (1 pt)**
  
   a. Adapter `GET /api/tasks` pour accepter un paramètre de requête facultatif `priority`.
   
   b. Sans paramètre, renvoyer toutes les tâches ; avec `?priority=high` (ou `low`/`medium`), effectuer le filtrage **dans MongoDB** ; avec une valeur invalide, répondre **400**.

> [!WARNING]
> Le filtrage se fait exclusivement avec le paramètre de requête `priority`.

## Exercice 3 — Interface HTML, CSS et JavaScript (4 points)

> [!NOTE]
> L'interface se trouve dans `src/static/`. Les actions doivent s'effectuer **sans rechargement complet de la page**.
Notez que depuis la page `index.html`, la modification d'une tâche doit **uniquement permettre de changer son état de complétion mais pas les autres champs**.

1. **Chargement initial (1 pt)** — Corriger `loadTasks()` pour récupérer la liste avec `fetch` et afficher les tâches dans le DOM.
   
2. **Formulaire (1 pt)** — Transmettre la priorité sélectionnée lors de la création d'une tâche.
   
3. **Filtre (1 pt)**

   a. Faire fonctionner le filtre par priorité en appelant `GET /api/tasks?priority=...`.
   
   b. L'option « Toutes » doit afficher l'ensemble des tâches.
   
5. **Présentation (1 pt)** — Améliorer la lisibilité avec Flexbox ; distinguer visuellement les tâches terminées et afficher clairement leur priorité.

> [!TIP]
> Rappel : Pour débugger la partie static, vous devrez utiliser le debugger du navigateur.

> [!IMPORTANT]
> Conserver les identifiants et attributs `data-testid` présents dans le HTML fourni.

## Exercice 4 — Cache Redis (3 points)

1. **Lecture du cache (1 pt)** — Pour `GET /api/tasks` **sans filtre**, lire d'abord la clé Redis `tasks:all`. Si elle n'existe pas, récupérer les tâches dans MongoDB et enregistrer le résultat dans Redis.

3. **Invalidation (1,5 pt)** — Supprimer la clé `tasks:all` après chaque création, modification et suppression **réussie** d'une tâche (**0,5 pt par opération**).
   
5. **Expiration (0,5 pt)** — Définir une durée de vie de **60 secondes** pour la clé de cache.

> [!NOTE]
> Les requêtes filtrées par priorité doivent interroger MongoDB directement et ne doivent pas réutiliser le cache de la liste complète.

## Exercice 5 — Authentification JWT (3 points)

1. **Extraction (1 pt)** — Corriger le middleware pour récupérer le token dans l'en-tête `Authorization: Bearer <token>` et permettre l'affichage d'un message d'erreur clair sur la page index.html en lieu et place de HTTP 401.
   
3. **Vérification (1 pt)** — Vérifier le JWT avec `jsonwebtoken` et renvoyer **401** si le token est absent, invalide ou expiré.
   
5. **Protection (1 pt)** — Protéger les routes `POST /api/tasks`, `PUT /api/tasks/:id` et `DELETE /api/tasks/:id`. Les routes `GET` restent publiques. 

> [!NOTE]
> La route `POST /api/auth/login` est fournie ; il n'est pas demandé de créer un nouveau système de connexion.

## Exercice 6 — Docker et Docker Compose (3 points)

1. **Connexions (1 pt)** — Adapter le fichier `compose.yaml` que le service `api` puisse contacter les services MongoDB et Redis.
   
3. **Persistance (1 pt)** — Ajouter un volume nommé pour préserver les données MongoDB lorsque son conteneur est recréé.
   
5. **Démarrage (1 pt)**

   a. Permettre le lancement des trois services avec `docker compose up --build -d`.
   b. L'application doit être accessible à **http://localhost:3000** (port interne de l'API : `1236`).
   c. Les autres services ne doivent pas être accessible sur `localhost`.


## Barème récapitulatif

| Exercice | Points |
|---|---:|
| 1. Recherches efficaces et API REST | 4 |
| 2. Mongoose et filtrage | 3 |
| 3. Interface HTML/CSS/JavaScript | 4 |
| 4. Redis | 3 |
| 5. Docker Compose | 3 |
| 6. JWT | 3 |
| **Total** | **20** |

## Démarrage et vérification

Depuis la racine du projet :

```bash
docker compose up --build -d
```

Ouvrir **http://localhost:3000** après le démarrage des services. La configuration Compose initiale peut nécessiter des corrections avant que l'application démarre correctement.

Pour lancer les tests publics, avec Node.js et les dépendances installées :

```bash
npm run check
```

Les tests publics constituent une aide à la vérification et ne couvrent pas nécessairement tous les critères de notation. Certains défauts du projet peuvent faire échouer ces tests avant correction.

## Rendu attendu

A la fin de l'examen, exécutez `bash export.sh`pour générer votre archive et la transmettre aux enseignants. 
