# ToDo List – MVC (Node.js + Express + PostgreSQL)

Ce projet est une version MVC de l'application ToDo :
- **Model** : `src/models/Task.js`
- **View** : frontend dans le dossier `public/`
- **Controller** : `src/controllers/taskController.js`
- **Routes** : `src/routes/taskRoutes.js`
- **Config DB** : `src/config/db.js`

## 1. Pré-requis

- Node.js installé
- PostgreSQL installé et en cours d'exécution

## 2. Création de la base de données

Dans un terminal psql :

```sql
CREATE DATABASE todo_db;

\c todo_db;

CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO tasks (title, done) VALUES ('Ma première tâche MVC', FALSE);
```

## 3. Installation des dépendances

```bash
npm install
```

## 4. Configuration de l'environnement

Copiez le fichier `.env.example` en `.env` puis adaptez les valeurs :

```bash
cp .env.example .env
```

## 5. Lancement du serveur

```bash
npm start
```

Le serveur démarre sur : `http://localhost:4002`

- Test API : `http://localhost:4002/`
- Liste des tâches : `http://localhost:4002/tasks`

## 6. Lancer le frontend

Ouvrez `public/index.html` avec Live Server (VS Code) ou un autre serveur statique.

L'URL de l'API est configurée dans `public/app.js` :

```js
const API_URL = "http://localhost:4002/tasks";
```
