# 🌱 Eco School Tycoon

Une application éducative interactive où les utilisateurs gèrent une école écologique virtuelle. Construite avec React, Vite et Elysia (TypeScript backend).

## 📁 Structure du Projet

```
eco-schooltycoon/
├── frontend/                 # React + Vite app
│   ├── src/
│   │   ├── components/      # Composants React
│   │   ├── context/         # AuthContext
│   │   ├── pages/           # Pages (Login, Dashboard)
│   │   ├── api/             # Client API Axios
│   │   └── App.jsx
│   └── package.json
│
├── backend/                  # Node.js + Elysia + Prisma
│   ├── src/
│   │   └── index.ts         # Serveur API
│   ├── prisma/
│   │   ├── schema.prisma    # Modèles BD
│   │   └── seed.js          # Données de test
│   └── package.json
│
├── QUICKSTART.md            # Guide de démarrage rapide
├── SETUP.md                 # Installation complète
├── API_TESTING.md           # Tests des endpoints
└── docker-compose.yml       # Configuration Docker
```

## 🚀 Quick Start (5 minutes)

### 1. Cloner et installer frontend
```bash
cd frontend
npm install
npm run dev
```
Accessible à `http://localhost:5173`

### 2. Installer backend
```bash
cd backend
npm install
```

### 3. Configurer PostgreSQL
```bash
# Option: Utiliser Docker
docker-compose up -d
```

### 4. Démarrer backend
```bash
cd backend
npm run prisma:migrate
npm run prisma:seed
npm run dev
```
Serveur sur `http://localhost:3000`

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Démarrage rapide (PostgreSQL + déploiement)
- **[SETUP.md](./SETUP.md)** - Installation détaillée
- **[API_TESTING.md](./API_TESTING.md)** - Tester les endpoints

## 🛠️ Stack Technologique

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **Three.js** - Graphiques 3D

### Backend
- **Elysia** - Web framework (TypeScript)
- **Prisma** - ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

## 🔐 API Endpoints

Tous les endpoints ont le prefix `/api`:

| Endpoint | Méthode | Auth | Description |
|----------|---------|------|-------------|
| `/` | GET | ❌ | Status du serveur |
| `/auth/register` | POST | ❌ | Créer un compte |
| `/auth/login` | POST | ❌ | Se connecter |
| `/user/current` | GET | ✅ | Récupérer l'utilisateur |
| `/user/current/getrole` | GET | ✅ | Récupérer le rôle |
| `/user/current/setrole` | PATCH | ✅ | Modifier le rôle |

✅ = Authentification requise

## 👥 Utilisateurs de Test

Après `npm run prisma:seed`:

| Email | Password | Rôle |
|-------|----------|------|
| teacher@example.com | password123 | TEACHER |
| student@example.com | password123 | STUDENT |
| admin@example.com | password123 | ADMIN |

## 🐳 Docker Compose

Démarrer tout avec Docker:
```bash
docker-compose up
```

Services:
- Backend: `http://localhost:3000`
- PostgreSQL: `localhost:5432`

## 🧪 Tests API

Voir [API_TESTING.md](./API_TESTING.md) pour des exemples cURL complets.

Quick test:
```bash
curl http://localhost:3000/api
```

## 🌐 Déploiement

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Déployer avec Vercel CLI ou GitHub
```

### Backend (Vercel, Railway, Render, etc)
```bash
cd backend
npm run build
# Configurer les variables d'environnement
```

**Variables d'environnement requises:**
```
DATABASE_URL
JWT_SECRET
CORS_ORIGIN
NODE_ENV
PORT
```

## 📝 Notes de Développement

- Frontend appelle backend sur `http://localhost:3000` (voir `src/api/client.js`)
- JWT tokens valides 7 jours
- Passwords hachés avec bcryptjs (10 rounds)
- Rôles: INITIAL, TEACHER, STUDENT, ADMIN
- Base de données: PostgreSQL (compatible avec Cloud)

## 🤝 Contribution

1. Fork le repo
2. Créer une branche (`git checkout -b feature/amazing`)
3. Commit les changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing`)
5. Ouvrir une Pull Request

## 📄 License

MIT - Voir LICENSE file

## 🆘 Support & Troubleshooting

Voir les sections "Troubleshooting" dans:
- [QUICKSTART.md](./QUICKSTART.md)
- [SETUP.md](./SETUP.md)

Ou ouvrir une issue sur GitHub.

## 🎯 Roadmap

- [ ] Système de jeu (gestion école)
- [ ] Dashboard complet
- [ ] Classrooms et étudiants
- [ ] Système de points/récompenses
- [ ] Analytics
- [ ] Admin panel
- [ ] Mobile app

---

**Créé avec ❤️ pour l'éducation écologique**
