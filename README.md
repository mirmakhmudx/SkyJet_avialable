# SkyJet

Airline booking system that puts classic data structures and algorithms to work: flight search, seat booking, check-in and route planning.

## Features

- **Booking flow**: search, seat selection, passenger details, confirmation
- **Check-in**: booking lookup and boarding pass
- **Live map**: aircraft positions from the public adsb.lol API
- **Admin pages**: flights, passengers, analytics, forecasting and reports

## Algorithms and data structures

| What | Where | Used for |
|---|---|---|
| Dijkstra | `app/Http/Controllers/RouteController.php` | Shortest routes |
| Bellman-Ford | `app/Services/BellmanFord.php` | Cheapest fares between airports |
| Recursive backtracking | `app/Services/FlightRerouter.php` | Alternative paths when a hub is closed |
| AVL tree | `app/Services/AVLTree.php` | Balanced, ordered lookup |
| Knuth-Morris-Pratt | `app/Services/KMPSearch.php` | Text search |
| Stack (LIFO) | `app/Services/CargoStack.php` | Cargo loading order |

## Tech stack

PHP 8.4, Laravel 13, Inertia with React, Tailwind CSS

## Getting started

```bash
git clone https://github.com/mirmakhmudx/SkyJet_avialable.git
cd SkyJet_avialable
composer install
cp .env.example .env
php artisan key:generate
# set the DB_* values in .env, then:
php artisan migrate --seed
npm install && npm run build
php artisan serve
```

## Known gaps

The `/admin` pages have no login check yet, so this is a learning project and not ready for production.

## Author

Mirmakhmud Kamilov · [GitHub](https://github.com/mirmakhmudx) · [LinkedIn](https://www.linkedin.com/in/mirmakhmud-kamilov-a2bb53335)
