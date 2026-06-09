<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Services\{AVLTree, KMPSearch, FlightRerouter};
use App\Models\{Flight, Passenger, Route};
use Illuminate\Support\Facades\DB;

class ReroutingController extends Controller {

    public function index() {
        $graph = $this->buildGraph();
        $rerouter   = new FlightRerouter($graph);
        $backtrack  = $rerouter->reroute('TAS', 'LHR', 'DXB');
        $avl    = new AVLTree();
        $flights = Flight::with('route')->limit(60)->get();
        foreach ($flights as $f) {
            $avl->insert((float)$f->economy_price, [
                'flight'     => $f->flight_number,
                'price'      => $f->economy_price,
                'route_id'   => $f->route_id,
            ]);
        }
        $priceRange = $avl->search(200, 500);
        $passengers  = Passenger::all(['id','first_name','last_name','email'])->toArray();
        $kmpResults  = KMPSearch::searchPassengers($passengers, 'ka');
        return Inertia::render('DSA/Index', [
            'backtracking' => $backtrack,
            'avl_results'  => array_slice($priceRange, 0, 10),
            'avl_height'   => $avl->getHeight(),
            'kmp_results'  => array_slice($kmpResults, 0, 8),
            'kmp_pattern'  => 'ka',
            'graph_nodes'  => count($graph),
        ]);
    }

    private function buildGraph(): array {
        $routes = DB::table('routes')
            ->join('airports as o', 'routes.origin_id', '=', 'o.id')
            ->join('airports as d', 'routes.destination_id', '=', 'd.id')
            ->select('o.code as from', 'd.code as to', 'routes.base_fare as fare')
            ->where('routes.is_active', true)->get();

        $graph = [];
        foreach ($routes as $r) {
            $graph[$r->from][] = ['to' => $r->to,   'fare' => $r->fare];
            $graph[$r->to][]   = ['to' => $r->from,  'fare' => $r->fare];
        }
        return $graph;
    }
}
