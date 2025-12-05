# 👨‍💻 Developer Guide

Pour les développeurs qui travaillent sur ce projet.

---

## 🎯 Avant de Commencer

### Prérequis
- Node.js 18+ 
- npm ou yarn
- PostgreSQL 12+ (local ou cloud)
- Git
- Un éditeur de code (VS Code recommandé)

### Extensions VS Code Recommandées
```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "prisma.prisma",
    "ms-azuretools.vscode-docker"
  ]
}
```

---

## 📁 Structure des Dossiers

```
backend/
├── src/
│   └── index.ts           # Point d'entrée principal
├── prisma/
│   ├── schema.prisma      # Schéma de la base de données
│   ├── seed.js            # Données de test
│   └── migrations/        # Migrations de base de données
├── dist/                  # Sortie TypeScript compilé
└── node_modules/          # Dépendances

frontend/
├── src/
│   ├── components/        # Composants React
│   ├── context/           # React Context
│   ├── pages/             # Pages de l'application
│   └── api/               # Client API
├── dist/                  # Build production
└── node_modules/          # Dépendances
```

---

## 🚀 Démarrage Rapide

### 1. Cloner et installer

```bash
# Frontend
cd frontend
npm install
npm run dev
# Accessible: http://localhost:5173

# Backend (autre terminal)
cd backend
npm install
npm run dev
# Accessible: http://localhost:3000
```

### 2. Configurer la base de données

```bash
cd backend

# Créer .env
cp .env.example .env

# Éditer DATABASE_URL dans .env
# Puis exécuter:
npm run prisma:migrate
npm run prisma:seed
```

### 3. Tester l'API

```bash
# Vérifier que le serveur tourne
curl http://localhost:3000/api

# Se connecter et obtenir un token
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "teacher@example.com", "password": "password123"}'
```

---

## 🛠️ Commandes Disponibles

### Backend

```bash
cd backend

# Développement
npm run dev              # Démarrer en mode watch
npm run build           # Compiler TypeScript
npm run start           # Démarrer production

# Database
npm run prisma:generate # Générer Prisma client
npm run prisma:migrate  # Créer/appliquer migrations
npm run prisma:studio   # Ouvrir Prisma Studio (GUI)
npm run prisma:seed     # Charger données de test

# Linting
npm run lint            # Vérifier les erreurs
```

### Frontend

```bash
cd frontend

# Développement
npm run dev             # Démarrer en mode watch
npm run build           # Build production
npm run preview         # Prévisualiser production
npm run lint            # Vérifier les erreurs
```

---

## 🔐 Authentification

### Flow d'Authentification

```
1. Frontend: POST /api/auth/register
   → Backend crée utilisateur avec password hashé
   
2. Frontend: POST /api/auth/login
   → Backend retourne JWT token
   
3. Frontend: Stocke token dans localStorage
   
4. Frontend: Ajoute token dans chaque requête
   Authorization: Bearer <token>
   
5. Backend: Vérifie token JWT
   → Si valide: exécute l'action
   → Si invalide: retourne 401
```

### Tester l'Authentification

```bash
# 1. Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@test.com",
    "firstname": "Test",
    "lastname": "User",
    "password": "password123"
  }'

# 2. Login
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "newuser@test.com", "password": "password123"}' | jq -r '.token')

echo "Token: $TOKEN"

# 3. Utiliser le token
curl http://localhost:3000/api/user/current \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📊 Architecture

### Backend (Elysia)

```typescript
// Points clés:
- .use(cors()) - CORS middleware
- .use(jwt()) - JWT middleware
- .derive() - Extraire l'utilisateur du token
- .post() / .get() / .patch() - Définir les routes
- Prisma client pour la base de données
```

### Frontend (React + Vite)

```typescript
// Points clés:
- AuthContext - Gestion globale auth
- useAuth() hook - Accéder à l'auth
- api/client.js - Client Axios configuré
- Axios interceptor - Ajouter token JWT
```

---

## 🐛 Debugging

### Backend

```bash
# Avec logs détaillés
DEBUG="eco:*" npm run dev

# Avec Prisma Studio (GUI)
npm run prisma:studio

# Voir les requêtes SQL
# Dans .env:
DATABASE_URL="... ?schema=public"
# Les logs SQL s'affichent dans le terminal
```

### Frontend

```bash
# Console du navigateur
# F12 ou Ctrl+Shift+I

# Network tab pour voir requêtes API
# Storage tab pour voir localStorage

# React DevTools extension
# https://react-devtools-tutorial.vercel.app/
```

---

## 🧪 Testing API

### Avec cURL

```bash
# GET
curl http://localhost:3000/api/user/current \
  -H "Authorization: Bearer $TOKEN"

# POST
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@test.com", "password": "pass"}'

# PATCH
curl -X PATCH http://localhost:3000/api/user/current/setrole \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"role": "TEACHER", "isProprietary": true}'
```

### Avec Postman

1. Importer la collection depuis `API_TESTING.md`
2. Configurer les variables:
   - `baseUrl`: http://localhost:3000
   - `token`: (obtenu après login)
3. Tester les endpoints

---

## 📁 Conventions de Code

### TypeScript

```typescript
// Toujours typer les données
interface User {
  id: string;
  email: string;
  role: "INITIAL" | "TEACHER" | "STUDENT" | "ADMIN";
}

// Utiliser const par défaut
const getUserRole = async (userId: string): Promise<string> => {
  // ...
};
```

### React

```javascript
// Nommer les composants en PascalCase
export function UserDashboard() {
  const { user } = useAuth();
  return <div>{user.email}</div>;
}

// Utiliser des hooks
const [state, setState] = useState(null);
```

### Prisma

```prisma
// Modèles en PascalCase
model User {
  id    String  @id @default(cuid())
  email String  @unique
}

// Relations avec @relation
model Post {
  author   User   @relation(fields: [authorId], references: [id])
  authorId String
}
```

---

## 🔄 Workflow Git

```bash
# 1. Créer une branche
git checkout -b feature/new-feature

# 2. Faire des changements
git add .
git commit -m "feat: description claire"

# 3. Pousser
git push origin feature/new-feature

# 4. Créer Pull Request

# 5. Après merge, mettre à jour local
git checkout main
git pull
git branch -d feature/new-feature
```

### Commit Messages

```
feat: ajouter nouvelle fonctionnalité
fix: corriger un bug
docs: mettre à jour documentation
refactor: restructurer le code
test: ajouter tests
```

---

## 🚀 Avant de Déployer

### Checklist

- [ ] Tous les tests passent
- [ ] Linting ok (`npm run lint`)
- [ ] Variables d'env configurées
- [ ] Database migrated
- [ ] Build success (`npm run build`)
- [ ] URLs API correctes
- [ ] JWT_SECRET changé
- [ ] Pas de console.log en production
- [ ] Pas de secrets dans le code

### Production Checklist

```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

---

## 📚 Ressources Utiles

### Docs Officielles
- [Elysia](https://elysiajs.com) - Framework backend
- [Prisma](https://www.prisma.io/docs) - ORM
- [React](https://react.dev) - Frontend
- [Vite](https://vitejs.dev) - Build tool
- [TypeScript](https://www.typescriptlang.org/docs) - Langage

### Outils Recommandés
- [VS Code](https://code.visualstudio.com/) - Éditeur
- [Postman](https://www.postman.com/) - API testing
- [pgAdmin](https://www.pgadmin.org/) - BD GUI
- [GitHub Desktop](https://desktop.github.com/) - Git GUI

### Tutoriels
- JWT: https://jwt.io/introduction
- RESTful APIs: https://restfulapi.net/
- React Hooks: https://react.dev/reference/react/hooks
- Prisma Queries: https://www.prisma.io/docs/orm/reference/prisma-client-reference

---

## 💡 Tips & Tricks

### Terminal Productivity

```bash
# Terminal multiplexer (tmux)
tmux new-session -d -s dev
tmux new-window -t dev -n frontend "cd frontend && npm run dev"
tmux new-window -t dev -n backend "cd backend && npm run dev"
tmux attach -t dev

# Ou simpler: utiliser VS Code integrated terminal

# Alias utiles
alias dev-start="./start-dev.sh"
alias db-ui="npm run prisma:studio"
```

### VS Code Settings

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### Prisma Tips

```bash
# Voir les données en GUI
npm run prisma:studio

# Réinitialiser la BD
npm run prisma:migrate reset

# Voir l'historique des migrations
npx prisma migrate status
```

---

## 🆘 Troubleshooting

### Port déjà utilisé

```bash
# Trouver le process
lsof -i :3000      # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Tuer le process
kill -9 <PID>      # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### Problèmes de permissions

```bash
# Si npm ne fonctionne pas
sudo npm install -g npm

# Réinitialiser cache
npm cache clean --force
```

### Issues de dépendances

```bash
# Réinstaller tout
rm -rf node_modules package-lock.json
npm install
```

---

## 🎯 Prochaines Étapes

1. Lire les docs: INDEX.md
2. Installer et configurer
3. Tester les endpoints
4. Explorer le code source
5. Ajouter des fonctionnalités
6. Déployer en production

---

**Happy Coding!** 🚀

Questions? Consultez la documentation ou ouvrez une issue.
