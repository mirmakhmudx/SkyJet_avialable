<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Booking;
use Illuminate\Support\Facades\Auth;

class ProfileDashboardController extends Controller {

    public function index() {
        $user = Auth::user();

        $bookings = Booking::with(['flight.route.origin','flight.route.destination'])
            ->where(function($q) use ($user) {
                $q->where('user_id', $user->id)
                    ->orWhereHas('passenger', fn($p) => $p->where('email', $user->email));
            })
            ->orderByDesc('created_at')
            ->get()
            ->map(fn($b) => [
                'id'          => $b->id,
                'pnr'         => $b->pnr,
                'flight'      => $b->flight->flight_number,
                'origin'      => $b->flight->route->origin->code,
                'origin_city' => $b->flight->route->origin->city,
                'dest'        => $b->flight->route->destination->code,
                'dest_city'   => $b->flight->route->destination->city,
                'departure'   => $b->flight->departure_at->format('d M Y H:i'),
                'arrival'     => $b->flight->arrival_at->format('d M Y H:i'),
                'class'       => $b->class,
                'seat'        => $b->seat_number,
                'total'       => $b->total,
                'status'      => $b->status,
                'checked_in'  => $b->checked_in,
                'baggage'     => $b->baggage_allowance,
            ]);

        return Inertia::render('Profile/Dashboard', [
            'user'     => ['name' => $user->name, 'email' => $user->email],
            'bookings' => $bookings,
            'stats'    => [
                'total'      => $bookings->count(),
                'upcoming'   => $bookings->whereIn('status',['confirmed','checked_in'])->count(),
                'checked_in' => $bookings->where('checked_in', true)->count(),
                'cancelled'  => $bookings->where('status','cancelled')->count(),
            ],
        ]);
    }

    public function cancel() {
        $pnr     = request('pnr');
        $user    = Auth::user();
        $booking = Booking::where('pnr', $pnr)
            ->where(function($q) use ($user) {
                $q->where('user_id', $user->id)
                    ->orWhereHas('passenger', fn($p) => $p->where('email', $user->email));
            })->firstOrFail();

        if ($booking->checked_in) {
            return back()->with('error', 'Cannot cancel checked-in booking');
        }
        $booking->update(['status' => 'cancelled']);
        return back()->with('success', 'Booking cancelled');
    }
}
