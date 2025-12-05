# Eco School Tycoon - Backend

Backend API pour Eco School Tycoon construit avec Elysia et Prisma.

## Configuration

### 1. Installer les dépendances

```bash
cd backend
npm install
# ou avec bun
bun install
```

### 2. Configurer la base de données

Copiez `.env.example` vers `.env` et configurer votre `DATABASE_URL`:

```bash
cp .env.example .env
```

Modifiez `.env`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/eco_schooltycoon"
JWT_SECRET="votre-clé-secrète-change-en-production"
CORS_ORIGIN="http://localhost:5173"
```

### 3. Exécuter les migrations Prisma

```bash
npm run prisma:migrate
# ou
bun run prisma:migrate
```

### 4. Démarrer le serveur

```bash
npm run dev
# ou
bun run dev
```

Le serveur démarre sur `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - Créer un compte
- `POST /auth/login` - Se connecter

### User
- `GET /user/current` - Récupérer l'utilisateur courant
- `GET /user/current/getrole` - Récupérer le rôle de l'utilisateur
- `PATCH /user/current/setrole` - Modifier le rôle de l'utilisateur

### Root
- `GET /` - Vérifier l'état du serveur

## Variables d'environnement

- `DATABASE_URL` - URL de connexion PostgreSQL
- `JWT_SECRET` - Clé secrète pour les tokens JWT
- `CORS_ORIGIN` - Origine autorisée pour CORS
- `NODE_ENV` - Environnement (development/production)
