<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\{Flight, Booking, Airport};
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DashboardController extends Controller {
    public function index() {
        $today = Carbon::today();
        $stats = [
            'flights_today'    => Flight::whereDate('departure_at', $today)->count(),
            'passengers_today' => Booking::whereHas('flight', fn($q)=>$q->whereDate('departure_at',$today))->whereNotIn('status',['cancelled'])->count(),
            'on_time_rate'     => $this->onTimeRate(),
            'revenue_today'    => Booking::whereHas('flight', fn($q)=>$q->whereDate('departure_at',$today))->whereNotIn('status',['cancelled'])->sum('total'),
        ];
        return Inertia::render('Dashboard', [
            'stats'          => $stats,
            'monthly_revenue'=> $this->monthlyRevenue(),
            'top_routes'     => $this->topRoutes(),
            'live_flights'   => $this->liveFlights(),
            'fleet_status'   => $this->fleetStatus(),
        ]);
    }
    private function onTimeRate(): float {
        $total   = Flight::where('departure_at','>=',Carbon::now()->subDays(7))->count();
        $delayed = Flight::where('departure_at','>=',Carbon::now()->subDays(7))->where('delay_minutes','>',15)->count();
        return $total > 0 ? round((($total-$delayed)/$total)*100,1) : 0;
    }
    private function monthlyRevenue(): array {
        return Booking::selectRaw("TO_CHAR(created_at,'YYYY-MM') as month, SUM(total) as revenue, COUNT(*) as bookings")
            ->whereNotIn('status',['cancelled'])->where('created_at','>=',Carbon::now()->subMonths(12))
            ->groupBy('month')->orderBy('month')->get()
            ->map(fn($r)=>['month'=>$r->month,'revenue'=>round($r->revenue/1000,1),'bookings'=>$r->bookings])->toArray();
    }
    private function topRoutes(): array {
        return DB::table('bookings')
            ->join('flights','bookings.flight_id','=','flights.id')
            ->join('routes','flights.route_id','=','routes.id')
            ->join('airports as o','routes.origin_id','=','o.id')
            ->join('airports as d','routes.destination_id','=','d.id')
            ->selectRaw("CONCAT(o.code,' → ',d.code) as route, COUNT(*) as bookings, SUM(bookings.total) as revenue")
            ->whereNotIn('bookings.status',['cancelled'])
            ->groupBy('routes.id','o.code','d.code')->orderByDesc('bookings')->limit(6)->get()->toArray();
    }
    private function liveFlights(): array {
        return Flight::with(['route.origin','route.destination'])
            ->whereIn('status',['boarding','departed','delayed','scheduled'])
            ->where('departure_at','<=',Carbon::now()->addHours(3))
            ->orderBy('departure_at')->limit(8)->get()
            ->map(fn($f)=>['id'=>$f->id,'number'=>$f->flight_number,'origin'=>$f->route->origin->code,'destination'=>$f->route->destination->code,'departure'=>$f->departure_at->format('H:i'),'gate'=>$f->gate,'terminal'=>$f->terminal,'status'=>$f->status,'delay'=>$f->delay_minutes])->toArray();
    }
    private function fleetStatus(): array {
        return DB::table('aircraft')->selectRaw('status, COUNT(*) as count')->groupBy('status')->get()->toArray();
    }
}
