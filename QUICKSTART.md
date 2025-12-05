# 🚀 Quick Start Guide - Backend

## 1️⃣ Installation

```bash
cd backend
npm install
```

## 2️⃣ Configuration PostgreSQL

### Option A: PostgreSQL Local
1. Installer PostgreSQL depuis [postgresql.org](https://www.postgresql.org/download/)
2. Créer une base de données:
```sql
CREATE DATABASE eco_schooltycoon;
```

### Option B: PostgreSQL Cloud (recommandé pour développement)
Utiliser l'un de ces services:
- **Vercel Postgres**: https://vercel.com/docs/storage/vercel-postgres
- **Railway**: https://railway.app (gratuit avec crédits)
- **Neon**: https://neon.tech (gratuit tier)
- **Render**: https://render.com

## 3️⃣ Configuration .env

Le fichier `.env` est déjà créé. Remplacez la `DATABASE_URL`:

```env
# Local PostgreSQL
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/eco_schooltycoon"

# Ou Vercel Postgres
DATABASE_URL="postgresql://[user]:[password]@[host]:[port]/[database]"
```

## 4️⃣ Migrations Prisma

```bash
# Appliquer les migrations
npm run prisma:migrate

# (Optionnel) Voir la BD avec Prisma Studio
npm run prisma:studio
```

## 5️⃣ Seed (données de test)

```bash
npm run prisma:seed
```

**Utilisateurs de test créés:**
- `teacher@example.com` - Password: `password123` (TEACHER)
- `student@example.com` - Password: `password123` (STUDENT)
- `admin@example.com` - Password: `password123` (ADMIN)

## 6️⃣ Démarrer le serveur

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3000` ✅

## 📝 Endpoints

Tous les endpoints commencent par `/api`:

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/api` | GET | Status du serveur |
| `/api/auth/register` | POST | Créer un compte |
| `/api/auth/login` | POST | Se connecter |
| `/api/user/current` | GET | Info utilisateur (auth required) |
| `/api/user/current/getrole` | GET | Rôle utilisateur (auth required) |
| `/api/user/current/setrole` | PATCH | Modifier le rôle (auth required) |

## 🧪 Test rapide

```bash
# Vérifier le serveur
curl http://localhost:3000/api

# Se connecter
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "password": "password123"
  }'

# Récupérer le token du résultat et l'utiliser pour les requêtes auth
curl http://localhost:3000/api/user/current \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## ⚙️ Troubleshooting

### Erreur: "could not connect to server"
- Vérifier que PostgreSQL tourne
- Vérifier `DATABASE_URL` dans `.env`

### Erreur: "Port 3000 déjà utilisé"
- Changer le port dans `.env`: `PORT=3001`
- Redémarrer le serveur

### Migrations échouées
```bash
# Réinitialiser la BD (⚠️ supprime tout)
npm run prisma:migrate reset
```

## 📚 Documentation
- [Elysia Docs](https://elysiajs.com)
- [Prisma Docs](https://www.prisma.io/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs)
