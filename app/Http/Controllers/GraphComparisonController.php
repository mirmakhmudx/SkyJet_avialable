<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class GraphComparisonController extends Controller {
    public function index() {
        $routes = DB::table('routes')
            ->join('airports as o', 'routes.origin_id', '=', 'o.id')
            ->join('airports as d', 'routes.destination_id', '=', 'd.id')
            ->select('o.code as from', 'd.code as to', 'routes.base_fare as fare')
            ->where('routes.is_active', true)->get();

        $airports = DB::table('airports')->orderBy('code')->pluck('code')->toArray();

        // Build Adjacency Matrix
        $matrix = [];
        foreach ($airports as $a) {
            foreach ($airports as $b) {
                $matrix[$a][$b] = 0;
            }
        }
        foreach ($routes as $r) {
            $matrix[$r->from][$r->to] = (int)$r->fare;
            $matrix[$r->to][$r->from] = (int)$r->fare;
        }

        // Build Adjacency List
        $adjList = [];
        foreach ($airports as $a) $adjList[$a] = [];
        foreach ($routes as $r) {
            $adjList[$r->from][] = ['to' => $r->to, 'fare' => (int)$r->fare];
            $adjList[$r->to][]   = ['to' => $r->from, 'fare' => (int)$r->fare];
        }

        // Stats
        $V = count($airports);
        $E = count($routes);

        return Inertia::render('Graph/Comparison', [
            'airports'    => $airports,
            'matrix'      => $matrix,
            'adj_list'    => $adjList,
            'stats' => [
                'vertices'       => $V,
                'edges'          => $E,
                'matrix_cells'   => $V * $V,
                'matrix_zeros'   => $V * $V - $E * 2,
                'matrix_nonzero' => $E * 2,
                'list_entries'   => $E * 2,
                'matrix_space'   => $V * $V,
                'list_space'     => $V + $E * 2,
                'density'        => round(($E * 2) / ($V * $V) * 100, 1),
            ],
        ]);
    }
}
