# Guide d'Installation et de Configuration

## 📋 Prérequis

- Node.js 18+
- npm ou bun
- PostgreSQL 12+ (local ou cloud)
- Git

## 🚀 Installation Rapide

### 1️⃣ Cloner et installer le frontend

```bash
cd frontend
npm install
npm run dev
```

Le frontend sera accessible à `http://localhost:5173`

### 2️⃣ Configurer PostgreSQL

Si vous n'avez pas PostgreSQL installé:
- **Windows**: Télécharger depuis [postgresql.org](https://www.postgresql.org/download/windows/)
- **macOS**: `brew install postgresql`
- **Linux**: `sudo apt-get install postgresql`

Créer une base de données:
```sql
CREATE DATABASE eco_schooltycoon;
```

Ou utiliser un service cloud comme:
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Railway](https://railway.app)
- [Neon](https://neon.tech)

### 3️⃣ Configurer le Backend

```bash
cd backend
npm install
```

Créer le fichier `.env` basé sur `.env.example`:
```bash
cp .env.example .env
```

**Éditer `.env`**:
```
DATABASE_URL="postgresql://username:password@localhost:5432/eco_schooltycoon"
JWT_SECRET="super-secret-key-change-this-in-production"
CORS_ORIGIN="http://localhost:5173"
NODE_ENV="development"
```

Exécuter les migrations:
```bash
npm run prisma:migrate
```

Démarrer le backend:
```bash
npm run dev
```

Le backend sera disponible à `http://localhost:3000`

## ✅ Vérifier la Configuration

1. **Backend en ligne**:
```bash
curl http://localhost:3000
```

Vous devriez voir:
```json
{
  "message": "Eco School Tycoon Backend",
  "version": "0.0.0",
  "status": "online"
}
```

2. **Frontend accessible**: `http://localhost:5173`

## 🧪 Tester les Endpoints

### Créer un compte
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "firstname": "Jean",
    "lastname": "Dupont",
    "password": "password123"
  }'
```

### Se connecter
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Vous recevrez un token JWT. Utiliser le pour les requêtes authentifiées:
```bash
curl http://localhost:3000/user/current \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🐛 Troubleshooting

### Erreur: "could not connect to server"
- Vérifier que PostgreSQL est en cours d'exécution
- Vérifier la `DATABASE_URL` dans `.env`

### Erreur: "Port 3000 déjà utilisé"
- Changer le port dans `src/index.ts`: `.listen(3001, ...)`

### Erreur CORS
- Vérifier que `CORS_ORIGIN` dans `.env` correspond à votre frontend URL

## 📚 Architecture

```
eco-schooltycoon/
├── frontend/              # React + Vite
│   ├── src/
│   │   ├── components/   # Composants React
│   │   ├── context/      # AuthContext
│   │   ├── pages/        # Pages (Login, Dashboard, etc)
│   │   └── api/          # Client API (axios)
│
├── backend/              # Elysia + Prisma
│   ├── src/
│   │   └── index.ts     # Serveur principal
│   ├── prisma/
│   │   └── schema.prisma # Modèles de BD
│   └── .env             # Variables d'environnement
```

## 📦 Déploiement

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Puis utiliser Vercel CLI ou GitHub integration
```

### Backend (Vercel, Railway, Render, etc)

Exemple avec Vercel:
```bash
cd backend
npm run build
# Déployer avec `vercel deploy`
```

N'oubliez pas de définir les variables d'environnement dans votre plateforme de déploiement!

## 🤝 Support

Pour toute question, consultez:
- Documentation Elysia: https://elysiajs.com
- Documentation Prisma: https://www.prisma.io/docs
- Documentation PostgreSQL: https://www.postgresql.org/docs
