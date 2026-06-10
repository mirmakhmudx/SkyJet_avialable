# ---- Build frontend (Node) ----
FROM node:20 AS frontend
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# ---- PHP + Laravel ----
FROM php:8.4-cli

# Tizim kutubxonalari + PHP extensionlar
RUN apt-get update && apt-get install -y \
    git unzip libpq-dev libpng-dev libonig-dev libxml2-dev libzip-dev zip \
    && docker-php-ext-install pdo pdo_pgsql pgsql gd mbstring zip bcmath

# Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /app

# PHP bog'liqliklar
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist

# Loyiha fayllari
COPY . .

# Frontend build natijasini ko'chiramiz
COPY --from=frontend /app/public/build ./public/build

RUN composer dump-autoload --optimize

# Storage ruxsatlari
RUN chmod -R 775 storage bootstrap/cache

# Port
ENV PORT=8000
EXPOSE 8000

# Ishga tushirish skripti
COPY docker-start.sh /docker-start.sh
RUN chmod +x /docker-start.sh
CMD ["/docker-start.sh"]
