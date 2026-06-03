FROM node:24-alpine AS builder

WORKDIR /app

# Copier les fichiers de configuration
COPY package*.json ./
COPY vite.config.js ./
COPY tailwind.config.js ./
COPY postcss.config.js ./

# Installer les dépendances
RUN npm install

# Copier le code source
COPY src ./src
COPY index.html ./

# Build
RUN npm run build

# Étape 2: Serveur de production
FROM node:24-alpine

WORKDIR /app

# Installer un serveur HTTP simple
RUN npm install -g serve

# Copier les fichiers buildés
COPY --from=builder /app/dist ./dist

# Copier le script d'entrypoint
COPY entrypoint.sh ./
RUN chmod +x ./entrypoint.sh

# Exposer le port
EXPOSE 3000

# Utiliser l'entrypoint pour générer la config à runtime
ENTRYPOINT ["./entrypoint.sh"]
