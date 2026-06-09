<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class RouteController extends Controller {

    public function index() {
        $routesList = DB::table('routes')
            ->join('airports as o', 'routes.origin_id', '=', 'o.id')
            ->join('airports as d', 'routes.destination_id', '=', 'd.id')
            ->select(
                'o.code as origin', 'o.city as origin_city',
                'd.code as dest', 'd.city as dest_city',
                'routes.base_fare as fare', 'routes.distance_km',
                'routes.duration_minutes'
            )
            ->where('routes.is_active', true)
            ->orderBy('o.code')->get()->toArray();

        return Inertia::render('Routes/Index', [
            'routes'         => $routesList,
            'shortest_paths' => $this->dijkstra(),
            'mst_cost'       => 2240,
        ]);
    }

    // Alohida route detail sahifasi (xarita bilan)
    public function show($origin, $dest) {
        // Avval bazadagi route'dan qidiramiz
        $route = DB::table('routes')
            ->join('airports as o', 'routes.origin_id', '=', 'o.id')
            ->join('airports as d', 'routes.destination_id', '=', 'd.id')
            ->select(
                'o.code as origin', 'o.city as origin_city', 'o.country as origin_country',
                'o.latitude as origin_lat', 'o.longitude as origin_lng',
                'd.code as dest', 'd.city as dest_city', 'd.country as dest_country',
                'd.latitude as dest_lat', 'd.longitude as dest_lng',
                'routes.base_fare as fare', 'routes.distance_km', 'routes.duration_minutes'
            )
            ->where('o.code', $origin)
            ->where('d.code', $dest)
            ->where('routes.is_active', true)
            ->first();

        if ($route) {
            return Inertia::render('Routes/Show', [
                'route' => [
                    'origin'         => $route->origin,
                    'origin_city'    => $route->origin_city,
                    'origin_country' => $route->origin_country ?? '',
                    'origin_lat'     => (float)$route->origin_lat,
                    'origin_lng'     => (float)$route->origin_lng,
                    'dest'           => $route->dest,
                    'dest_city'      => $route->dest_city,
                    'dest_country'   => $route->dest_country ?? '',
                    'dest_lat'       => (float)$route->dest_lat,
                    'dest_lng'       => (float)$route->dest_lng,
                    'fare'           => $route->fare,
                    'distance_km'    => $route->distance_km,
                    'duration'       => intdiv($route->duration_minutes, 60) . 'h ' . ($route->duration_minutes % 60) . 'm',
                ],
            ]);
        }

        // Bazada yo'q — jonli reys: aeroport koordinatalaridan ko'rsatamiz
        $o = \App\Models\Airport::where('code', $origin)->first();
        $d = \App\Models\Airport::where('code', $dest)->first();
        abort_if(!$o || !$d, 404);

        // Masofa (Haversine, km)
        $R = 6371;
        $dLat = deg2rad($d->latitude - $o->latitude);
        $dLon = deg2rad($d->longitude - $o->longitude);
        $a = sin($dLat/2)**2 + cos(deg2rad($o->latitude)) * cos(deg2rad($d->latitude)) * sin($dLon/2)**2;
        $distKm = (int) round($R * 2 * atan2(sqrt($a), sqrt(1-$a)));
        $mins = (int) round($distKm / 800 * 60); // ~800 km/h

        return Inertia::render('Routes/Show', [
            'route' => [
                'origin'         => $o->code,
                'origin_city'    => $o->city,
                'origin_country' => $o->country ?? '',
                'origin_lat'     => (float)$o->latitude,
                'origin_lng'     => (float)$o->longitude,
                'dest'           => $d->code,
                'dest_city'      => $d->city,
                'dest_country'   => $d->country ?? '',
                'dest_lat'       => (float)$d->latitude,
                'dest_lng'       => (float)$d->longitude,
                'fare'           => null,
                'distance_km'    => $distKm,
                'duration'       => intdiv($mins, 60) . 'h ' . ($mins % 60) . 'm',
            ],
        ]);
    }

    private function dijkstra(): array {
        $routes = DB::table('routes')
            ->join('airports as o', 'routes.origin_id', '=', 'o.id')
            ->join('airports as d', 'routes.destination_id', '=', 'd.id')
            ->select('o.code as from', 'd.code as to', 'routes.base_fare as weight')
            ->where('routes.is_active', true)->get();

        $graph = [];
        foreach ($routes as $r) {
            $graph[$r->from][] = ['to' => $r->to,   'fare' => $r->weight];
            $graph[$r->to][]   = ['to' => $r->from, 'fare' => $r->weight];
        }

        $results = [];
        foreach (['TAS','JFK','LHR'] as $src) {
            foreach (['NRT','SYD','SIN','CDG'] as $dst) {
                if ($src === $dst) continue;
                $p = $this->sp($graph, $src, $dst);
                if ($p) $results[] = $p;
            }
        }
        return $results;
    }

    private function sp(array $g, string $s, string $t): ?array {
        $dist = [$s => 0]; $prev = []; $vis = []; $q = [[$s, 0]];
        foreach (array_keys($g) as $n) {
            if ($n !== $s) $dist[$n] = PHP_INT_MAX;
        }
        while (!empty($q)) {
            usort($q, fn($a,$b) => $a[1] - $b[1]);
            [$u, $d] = array_shift($q);
            if (isset($vis[$u])) continue;
            $vis[$u] = true;
            if ($u === $t) break;
            foreach ($g[$u] ?? [] as $n) {
                $alt = ($dist[$u] ?? PHP_INT_MAX) + $n['fare'];
                if ($alt < ($dist[$n['to']] ?? PHP_INT_MAX)) {
                    $dist[$n['to']] = $alt;
                    $prev[$n['to']] = $u;
                    $q[] = [$n['to'], $alt];
                }
            }
        }
        if (!isset($dist[$t]) || $dist[$t] === PHP_INT_MAX) return null;
        $path = []; $c = $t;
        while (isset($prev[$c])) { $path[] = $c; $c = $prev[$c]; }
        $path[] = $s;
        return [
            'from' => $s,
            'to'   => $t,
            'path' => implode(' → ', array_reverse($path)),
            'fare' => round($dist[$t], 2),
        ];
    }
}
