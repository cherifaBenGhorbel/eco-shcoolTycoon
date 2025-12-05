FROM node:20-alpine

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./
COPY prisma ./prisma/

# Installer les dépendances
RUN npm ci

# Copier le code source
COPY src ./src
COPY tsconfig.json .

# Générer Prisma client
RUN npm run prisma:generate

# Builder le projet
RUN npm run build

# Exposer le port
EXPOSE 3000

# Démarrer le serveur
CMD ["npm", "start"]
