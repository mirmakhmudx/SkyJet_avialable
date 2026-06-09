<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\{Flight, Airport, Aircraft, Booking, Passenger};
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AdminController extends Controller {

    public function index() {
        $stats = [
            'total_flights'  => Flight::count(),
            'total_bookings' => Booking::count(),
            'total_revenue'  => Booking::whereNotIn('status',['cancelled'])->sum('total'),
            'cancelled'      => Booking::where('status','cancelled')->count(),
        ];

        $search = request("search");
        $status = request("status");

        $flights = Flight::with(['route.origin','route.destination','aircraft'])->when($search, fn($q) => $q->where("flight_number", "like", "%{$search}%")->orWhereHas("route.origin", fn($q) => $q->where("code", "like", "%{$search}%"))->orWhereHas("route.destination", fn($q) => $q->where("code", "like", "%{$search}%")))

            ->when($status, fn($q) => $q->where("status", $status))
            ->orderByDesc("departure_at")->paginate(15)->withQueryString();

        $flights->getCollection()->transform(fn($f)=>[
            'id'            => $f->id,
            'number'        => $f->flight_number,
            'origin'        => $f->route->origin->code,
            'dest'          => $f->route->destination->code,
            'departure'     => $f->departure_at->format('d M Y H:i'),
            'arrival'       => $f->arrival_at->format('d M Y H:i'),
            'aircraft'      => $f->aircraft->model,
            'status'        => $f->status,
            'economy_price' => $f->economy_price,
            'bookings'      => $f->bookings()->count(),
        ]);

        return Inertia::render('Admin/Index', [
            'stats'   => $stats,
            'flights' => $flights,
            'filters' => ['search' => $search, 'status' => $status],
        ]);
    }

    public function createFlight() {
        return Inertia::render('Admin/CreateFlight', [
            'airports' => Airport::orderBy('city')->get(['id','code','city','country']),
            'aircraft' => Aircraft::where('status','active')->get(['id','registration','model','total_seats']),
        ]);
    }


    public function storeFlight() {
        $data = request()->validate([
            'flight_number'  => 'required|string|unique:flights,flight_number',
            'origin_id'      => 'required|exists:airports,id',
            'destination_id' => 'required|exists:airports,id|different:origin_id',
            'aircraft_id'    => 'required|exists:aircraft,id',
            'departure_at'   => 'required|date|after:now',
            'economy_price'  => 'required|numeric|min:1',
            'business_price' => 'required|numeric|min:1',
            'first_price'    => 'nullable|numeric|min:1',
            'gate'           => 'nullable|string',
            'terminal'       => 'nullable|string',
        ]);

        // Aircraft conflict check — bir samolyot bir vaqtda ikki reysda bo'la olmaydi
        $conflict = \App\Models\Flight::where('aircraft_id', $data['aircraft_id'])
            ->whereBetween('departure_at', [
                \Carbon\Carbon::parse($data['departure_at'])->subHours(2),
                \Carbon\Carbon::parse($data['departure_at'])->addHours(2),
            ])
            ->exists();

        if ($conflict) {
            return back()->withErrors([
                'aircraft_id' => 'This aircraft already has a flight within 2 hours of this departure time!'
            ])->withInput();
        }

        $route = \App\Models\Route::firstOrCreate(
            ['origin_id'=>$data['origin_id'],'destination_id'=>$data['destination_id']],
            ['distance_km'=>1000,'duration_minutes'=>120,'base_fare'=>$data['economy_price'],'is_active'=>true]
        );

        $dep = Carbon::parse($data['departure_at']);
        $arr = $dep->copy()->addMinutes($route->duration_minutes);
        $ac  = Aircraft::find($data['aircraft_id']);

        Flight::create([
            'flight_number'      => strtoupper($data['flight_number']),
            'route_id'           => $route->id,
            'aircraft_id'        => $data['aircraft_id'],
            'departure_at'       => $dep,
            'arrival_at'         => $arr,
            'status'             => 'scheduled',
            'gate'               => $data['gate'] ?? 'A1',
            'terminal'           => $data['terminal'] ?? '1',
            'economy_price'      => $data['economy_price'],
            'business_price'     => $data['business_price'],
            'first_price'        => $data['first_price'] ?? $data['business_price']*2,
            'available_economy'  => $ac->economy_seats,
            'available_business' => $ac->business_seats,
            'available_first'    => $ac->first_seats,
            'delay_minutes'      => 0,
        ]);

        return redirect()->route('admin.index')->with('success','Flight created!');
    }

    public function editFlight(Flight $flight) {
        $flight->load(['route.origin','route.destination','aircraft']);
        return Inertia::render('Admin/EditFlight', [
            'flight' => [
                'id'             => $flight->id,
                'flight_number'  => $flight->flight_number,
                'origin_id'      => $flight->route->origin_id,
                'destination_id' => $flight->route->destination_id,
                'aircraft_id'    => $flight->aircraft_id,
                'departure_at'   => $flight->departure_at->format('Y-m-d\TH:i'),
                'economy_price'  => $flight->economy_price,
                'business_price' => $flight->business_price,
                'first_price'    => $flight->first_price,
                'gate'           => $flight->gate,
                'terminal'       => $flight->terminal,
                'status'         => $flight->status,
            ],
            'airports' => Airport::orderBy('city')->get(['id','code','city','country']),
            'aircraft' => Aircraft::where('status','active')->get(['id','registration','model','total_seats']),
        ]);
    }

    public function updateFlight(Flight $flight) {
        $data = request()->validate([
            'economy_price'  => 'required|numeric|min:1',
            'business_price' => 'required|numeric|min:1',
            'first_price'    => 'nullable|numeric|min:1',
            'gate'           => 'nullable|string',
            'terminal'       => 'nullable|string',
            'status'         => 'required|in:scheduled,boarding,departed,arrived,delayed,cancelled',
            'delay_minutes'  => 'nullable|integer|min:0',
        ]);
        $flight->update($data);
        return redirect()->route('admin.index')->with('success','Flight updated!');
    }

    public function deleteFlight(Flight $flight) {
        if ($flight->bookings()->whereNotIn('status',['cancelled'])->count() > 0) {
            return back()->with('error','Cannot delete flight with active bookings');
        }
        $flight->delete();
        return redirect()->route('admin.index')->with('success','Flight deleted!');
    }

    public function passengers() {
        $passengers = Passenger::withCount('bookings')
            ->orderByDesc('bookings_count')
            ->paginate(20);

        $passengers->getCollection()->transform(fn($p)=>[
            'id'          => $p->id,
            'name'        => $p->full_name,
            'email'       => $p->email,
            'phone'       => $p->phone,
            'nationality' => $p->nationality,
            'loyalty'     => $p->loyalty_tier,
            'points'      => $p->loyalty_points,
            'bookings'    => $p->bookings_count,
        ]);

        return Inertia::render('Admin/Passengers', [
            'passengers' => $passengers,
        ]);
    }
}
