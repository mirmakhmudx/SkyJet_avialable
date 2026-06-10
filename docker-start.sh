#!/bin/bash
set -e

echo "==> Clearing & caching config..."
php artisan config:clear || true
php artisan config:cache || true
php artisan route:cache || true

echo "==> Fresh migrate + seed (demo data)..."
php artisan migrate:fresh --seed --force || true

echo "==> Starting server on port ${PORT:-8000}..."
php artisan serve --host=0.0.0.0 --port=${PORT:-8000}
