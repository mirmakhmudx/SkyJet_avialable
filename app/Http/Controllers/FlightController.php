<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Flight;

class FlightController extends Controller {

    public function index() {
        $search = request('search');
        $status = request('status');
        $date   = request('date');

        $flights = Flight::with(['route.origin','route.destination','aircraft'])
            ->when($search, fn($q) => $q->where('flight_number','like',"%{$search}%")
                ->orWhereHas('route.origin',    fn($q) => $q->where('code','like',"%{$search}%"))
                ->orWhereHas('route.destination',fn($q) => $q->where('code','like',"%{$search}%")))
            ->when($status, fn($q) => $q->where('status', $status))
            ->when($date,   fn($q) => $q->whereDate('departure_at', $date))
            ->orderBy('departure_at','desc')
            ->paginate(20)->withQueryString();

        $flights->getCollection()->transform(fn($f)=>[
            'id'            => $f->id,
            'number'        => $f->flight_number,
            'origin'        => $f->route->origin->code,
            'origin_city'   => $f->route->origin->city,
            'destination'   => $f->route->destination->code,
            'dest_city'     => $f->route->destination->city,
            'departure'     => $f->departure_at->format('d M Y H:i'),
            'arrival'       => $f->arrival_at->format('d M Y H:i'),
            'aircraft'      => $f->aircraft->model,
            'status'        => $f->status,
            'delay'         => $f->delay_minutes,
            'gate'          => $f->gate,
            'terminal'      => $f->terminal,
            'economy_price' => $f->economy_price,
            'business_price'=> $f->business_price,
            'load_factor'   => $f->load_factor,
        ]);

        return Inertia::render('Flights/Index', [
            'flights' => $flights,
            'filters' => ['search'=>$search,'status'=>$status,'date'=>$date],
        ]);
    }

    public function show(Flight $flight) {
        $flight->load(['route.origin','route.destination','aircraft','bookings.passenger']);
        return Inertia::render('Flights/Show', [
            'flight' => [
                'id'             => $flight->id,
                'number'         => $flight->flight_number,
                'origin'         => $flight->route->origin->code,
                'origin_city'    => $flight->route->origin->city,
                'origin_country' => $flight->route->origin->country ?? '',
                'origin_lat'     => (float)$flight->route->origin->latitude,
                'origin_lng'     => (float)$flight->route->origin->longitude,
                'dest'           => $flight->route->destination->code,
                'dest_city'      => $flight->route->destination->city,
                'dest_country'   => $flight->route->destination->country ?? '',
                'dest_lat'       => (float)$flight->route->destination->latitude,
                'dest_lng'       => (float)$flight->route->destination->longitude,
                'departure'      => $flight->departure_at->format('d M Y H:i'),
                'arrival'        => $flight->arrival_at->format('d M Y H:i'),
                'duration'       => $flight->route->duration_formatted ?? ($flight->route->duration_minutes . ' min'),
                'aircraft'       => $flight->aircraft->model,
                'aircraft_reg'   => $flight->aircraft->registration,
                'total_seats'    => $flight->aircraft->total_seats,
                'status'         => $flight->status,
                'gate'           => $flight->gate,
                'terminal'       => $flight->terminal,
                'economy_price'  => $flight->economy_price,
                'business_price' => $flight->business_price,
                'first_price'    => $flight->first_price,
                'delay'          => $flight->delay_minutes,
                'distance'       => $flight->route->distance_km,
                'bookings_count' => $flight->bookings->count(),
                'load_factor'    => $flight->aircraft->total_seats > 0
                    ? round($flight->bookings->count() / $flight->aircraft->total_seats * 100, 1)
                    : 0,
            ],
        ]);
    }
}
