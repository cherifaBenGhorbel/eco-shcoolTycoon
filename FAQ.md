# ❓ FAQ - Foire Aux Questions

## Installation & Setup

### Q: Comment installer le projet?
**A:** Voir [QUICKSTART.md](./QUICKSTART.md) - guide 5 minutes ou [SETUP.md](./SETUP.md) - guide complet

### Q: Quel NodeJS avoir?
**A:** Node.js 18+ requis. Vérifiez avec: `node --version`

### Q: Quand dois-je utiliser Docker?
**A:** Docker est optionnel. Utilisez-le si vous n'avez pas PostgreSQL installé localement.

### Q: Ma base de données ne se connecte pas
**A:** 
1. Vérifiez PostgreSQL est en cours d'exécution
2. Vérifiez `DATABASE_URL` dans `backend/.env`
3. Testez: `psql <YOUR_CONNECTION_STRING>`

### Q: Comment obtenir une DATABASE_URL?
**A:** 
- Local: `postgresql://postgres:password@localhost:5432/eco_schooltycoon`
- Cloud: Vercel, Railway, Neon, ou Render

---

## Configuration & Variables

### Q: Où configurer les variables d'environnement?
**A:** Fichier `backend/.env` (créer depuis `.env.example`)

### Q: Qu'est-ce que le JWT_SECRET?
**A:** Clé secrète pour signer les tokens JWT. Générez une forte clé:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Q: Pourquoi mon frontend ne peut pas accéder au backend?
**A:** Vérifiez `CORS_ORIGIN` dans `backend/.env` = URL de votre frontend (default: `http://localhost:5173`)

---

## API & Authentication

### Q: Comment tester l'API?
**A:** Voir [API_TESTING.md](./API_TESTING.md) pour exemples cURL et Postman

### Q: Comment obtenir un token JWT?
**A:** 
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@test.com", "password": "pass"}'
```

### Q: Comment utiliser le token?
**A:** Ajoutez dans le header `Authorization`:
```bash
curl http://localhost:3000/api/user/current \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Q: Combien de temps le token est-il valide?
**A:** 7 jours par défaut. À modifier dans `backend/src/index.ts`

### Q: Quels sont les rôles disponibles?
**A:** `INITIAL`, `TEACHER`, `STUDENT`, `ADMIN`

---

## Développement

### Q: Comment démarrer frontend ET backend?
**A:** 
- Terminal 1: `cd backend && npm run dev`
- Terminal 2: `cd frontend && npm run dev`
- Ou utilisez: `./start-dev.sh` (Unix) ou `.\start-dev.ps1` (Windows)

### Q: Où sont les utilisateurs de test?
**A:** Après `npm run prisma:seed`:
```
teacher@example.com / password123
student@example.com / password123
admin@example.com / password123
```

### Q: Comment voir ma base de données?
**A:** `npm run prisma:studio` (ouvre une GUI Prisma)

### Q: Comment ajouter une colonne à la base de données?
**A:**
1. Modifiez `backend/prisma/schema.prisma`
2. Exécutez: `npm run prisma:migrate`
3. Nommez la migration

### Q: Comment réinitialiser la base de données?
**A:** ⚠️ DANGER - supprime tout:
```bash
npm run prisma:migrate reset
```

---

## Debugging

### Q: Comment voir les logs du backend?
**A:** Les logs s'affichent dans le terminal où vous avez lancé `npm run dev`

### Q: Comment voir les requêtes SQL?
**A:** Activer les logs Prisma dans `.env`:
```
DATABASE_URL="postgresql://...?schema=public"
```

### Q: Le port 3000 est déjà utilisé
**A:** Changez le port dans `backend/.env`:
```
PORT=3001
```

### Q: Comment réinitialiser les types TypeScript?
**A:** 
```bash
npm run prisma:generate
```

---

## Déploiement

### Q: Comment déployer le backend?
**A:** Voir [DEPLOYMENT.md](./DEPLOYMENT.md) - guide complet pour Vercel, Railway, Render

### Q: Comment déployer le frontend?
**A:** Voir [DEPLOYMENT.md](./DEPLOYMENT.md) - sections Vercel

### Q: Quelles variables d'env pour la production?
**A:**
```
DATABASE_URL=postgresql://...
JWT_SECRET=strong-random-key
CORS_ORIGIN=https://your-domain.com
NODE_ENV=production
```

### Q: Comment faire un backup de ma base de données?
**A:** Dépend du provider (Vercel/Railway/Neon). Voir leur documentation.

---

## Erreurs Courantes

### Q: "Cannot GET /api/user/current"
**A:** Vous n'avez pas fourni le token JWT. Ajoutez le header:
```
Authorization: Bearer YOUR_TOKEN
```

### Q: "Unauthorized" au login
**A:** 
1. Vérifiez l'email/password
2. Vérifiez l'utilisateur existe (après seed ou registration)
3. Assurez-vous que `npm run prisma:seed` a été exécuté

### Q: "CORS error" depuis le frontend
**A:** Vérifiez `CORS_ORIGIN` dans `backend/.env` = URL du frontend

### Q: "Database connection refused"
**A:**
1. PostgreSQL n'est pas en cours d'exécution
2. DATABASE_URL incorrecte
3. Identifiants incorrects

### Q: "TypeScript compilation error"
**A:** Vérifiez votre code TypeScript:
```bash
npx tsc --noEmit
```

---

## Performance

### Q: Comment optimiser le backend?
**A:**
1. Utiliser l'indexation Prisma
2. Ajouter la mise en cache
3. Limiter les requêtes avec pagination
4. Monitorer avec des outils (Sentry, etc.)

### Q: Pourquoi le démarrage est lent?
**A:** Prisma génère le client au premier démarrage. Relancez pour vérifier.

---

## Sécurité

### Q: Est-ce que mon code est sécurisé?
**A:** Vérifications faites:
- ✅ Hachage des mots de passe (bcryptjs)
- ✅ JWT tokens avec expiration
- ✅ CORS protection
- ✅ Input validation
- ✅ Protection SQL injection (Prisma)

### Q: Dois-je changer JWT_SECRET?
**A:** OUI! Avant déployer en production:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Q: Les mots de passe sont-ils hashés?
**A:** Oui, avec bcryptjs (10 rounds)

---

## Frontend Integration

### Q: Comment mettre à jour le baseURL du frontend?
**A:** Fichier `frontend/src/api/client.js`:
```javascript
const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 10000,
});
```

### Q: Comment accéder au contexte d'authentification?
**A:**
```javascript
import { useAuth } from './context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  // ...
}
```

### Q: Comment stocker le token?
**A:** Automatiquement dans localStorage par AuthContext

---

## Support & Help

### Je suis bloqué
**A:** 
1. Lire le fichier approprié:
   - [INDEX.md](./INDEX.md) - Accueil
   - [QUICKSTART.md](./QUICKSTART.md) - Démarrage
   - [API_TESTING.md](./API_TESTING.md) - API testing
   
2. Consulter [CHECKLIST.md](./CHECKLIST.md) pour problèmes courants

3. Lire [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) pour infos techniques

### Où poster une question?
**A:** 
1. Vérifiez cette FAQ
2. Cherchez dans la documentation
3. Consultez les docs officielles (liens dans DEVELOPER_GUIDE.md)
4. Ouvrez une issue GitHub

---

## Ressources Rapides

| Ressource | URL |
|-----------|-----|
| Elysia Docs | https://elysiajs.com |
| Prisma Docs | https://www.prisma.io/docs |
| React Docs | https://react.dev |
| TypeScript | https://www.typescriptlang.org |
| PostgreSQL | https://www.postgresql.org/docs |
| JWT | https://jwt.io |

---

## Commandes Rapides

```bash
# Backend
cd backend && npm install              # Installer deps
npm run dev                           # Développement
npm run prisma:migrate               # Migrations
npm run prisma:seed                  # Données test
npm run prisma:studio                # GUI DB
npm run build                        # Compiler

# Frontend
cd frontend && npm install           # Installer deps
npm run dev                         # Développement
npm run build                       # Production build

# Docker
docker-compose up                   # Démarrer tout
docker-compose down                 # Arrêter tout
```

---

## Prochaines Étapes

1. ✅ Voir [INDEX.md](./INDEX.md)
2. ✅ Suivre [QUICKSTART.md](./QUICKSTART.md)
3. ✅ Tester avec [API_TESTING.md](./API_TESTING.md)
4. ✅ Développer!
5. ✅ Déployer avec [DEPLOYMENT.md](./DEPLOYMENT.md)

---

**Questions fréquentes?** Consultez les docs ou demandez!

**Happy coding!** 🚀
