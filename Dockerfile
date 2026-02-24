# Étape 1 : Build de l'application
FROM node:20-alpine AS build

WORKDIR /app

# On copie les fichiers de dépendances pour profiter du cache Docker
COPY package*.json ./
RUN npm install

# On copie le reste du code et on build
COPY . .
RUN npm run build

# Étape 2 : Serveur de production
FROM nginx:stable-alpine

# On copie les fichiers compilés de l'étape précédente vers le dossier Nginx
# Note : Avec Vite, le dossier de sortie est 'dist', avec CRA c'est 'build'
COPY --from=build /app/dist /usr/share/nginx/html

# On expose le port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
