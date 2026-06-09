<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\{Flight, Airport};
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class SearchController extends Controller {
    public function index() {
        $airports = Airport::orderBy('city')->get(['id','code','city','country','name']);
        return Inertia::render('Search/Index', ['airports' => $airports]);
    }

    public function search() {
        $from     = request('from');
        $to       = request('to');
        $date     = request('date');
        $pax      = (int) request('passengers', 1);
        $class    = request('class', 'economy');
        $tripType = request('trip_type', 'one_way');

        $outbound = $this->searchFlights($from, $to, $date, $pax, $class);

        $return = [];
        if ($tripType === 'round_trip' && request('return_date')) {
            $return = $this->searchFlights($to, $from, request('return_date'), $pax, $class);
        }

        return Inertia::render('Search/Results', [
            'outbound'   => $outbound,
            'return'     => $return,
            'search'     => request()->only('from','to','date','return_date','passengers','class','trip_type'),
            'airports'   => Airport::orderBy('city')->get(['id','code','city','country']),
        ]);
    }

    private function searchFlights($from, $to, $date, $pax, $class) {
        $priceCol = $class === 'business' ? 'business_price' : ($class === 'first' ? 'first_price' : 'economy_price');
        $availCol = $class === 'business' ? 'available_business' : ($class === 'first' ? 'available_first' : 'available_economy');

        return Flight::with(['route.origin','route.destination','aircraft'])
            ->whereHas('route.origin',      fn($q) => $q->where('code', $from))
            ->whereHas('route.destination', fn($q) => $q->where('code', $to))
            ->whereDate('departure_at', $date)
            ->where($availCol, '>=', $pax)
            ->whereNotIn('status', ['cancelled'])
            ->orderBy('departure_at')
            ->get()
            ->map(fn($f) => [
                'id'          => $f->id,
                'number'      => $f->flight_number,
                'origin'      => $f->route->origin->code,
                'origin_city' => $f->route->origin->city,
                'dest'        => $f->route->destination->code,
                'dest_city'   => $f->route->destination->city,
                'departure'   => $f->departure_at->format('H:i'),
                'arrival'     => $f->arrival_at->format('H:i'),
                'duration'    => $f->route->duration_formatted,
                'aircraft'    => $f->aircraft->model,
                'price'       => $f->{$priceCol},
                'available'   => $f->{$availCol},
                'status'      => $f->status,
                'gate'        => $f->gate,
                'stops'       => 0,
                'class'       => $class,
            ]);
    }
}
