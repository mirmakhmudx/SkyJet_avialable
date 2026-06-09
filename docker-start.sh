#!/bin/bash
set -e

echo "==> Caching config..."
php artisan config:cache || true
php artisan route:cache || true

echo "==> Running migrations..."
php artisan migrate --force || true

echo "==> Starting server on port ${PORT:-8000}..."
php artisan serve --host=0.0.0.0 --port=${PORT:-8000}
