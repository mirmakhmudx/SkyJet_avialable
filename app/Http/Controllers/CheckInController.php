<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Booking;
use Carbon\Carbon;

class CheckInController extends Controller {

    public function index() {
        return Inertia::render('CheckIn/Index');
    }

    public function lookup() {
        $pnr = strtoupper(trim(request('pnr', '')));
        if (!$pnr) return response()->json(['error' => 'PNR required'], 422);

        $booking = Booking::with(['flight.route.origin','flight.route.destination','flight.aircraft','passenger'])
                          ->where('pnr', $pnr)->first();

        if (!$booking) return response()->json(['error' => 'Booking not found'], 404);

        if ($booking->checked_in) {
            return response()->json(['error' => 'Already checked in', 'checked_in' => true], 422);
        }

        return response()->json([
            'booking' => [
                'id'          => $booking->id,
                'pnr'         => $booking->pnr,
                'passenger'   => $booking->passenger->full_name,
                'initials'    => $booking->passenger->initials,
                'email'       => $booking->passenger->email,
                'flight'      => $booking->flight->flight_number,
                'origin'      => $booking->flight->route->origin->code,
                'origin_city' => $booking->flight->route->origin->city,
                'dest'        => $booking->flight->route->destination->code,
                'dest_city'   => $booking->flight->route->destination->city,
                'departure'   => $booking->flight->departure_at->format('d M Y H:i'),
                'arrival'     => $booking->flight->arrival_at->format('d M Y H:i'),
                'gate'        => $booking->flight->gate,
                'terminal'    => $booking->flight->terminal,
                'seat'        => $booking->seat_number,
                'class'       => $booking->class,
                'baggage'     => $booking->baggage_allowance,
                'status'      => $booking->status,
            ]
        ]);
    }

    public function confirm() {
        $pnr     = strtoupper(trim(request('pnr', '')));
        $booking = Booking::with(['flight','passenger'])->where('pnr', $pnr)->firstOrFail();

        if ($booking->checked_in) {
            return response()->json(['error' => 'Already checked in'], 422);
        }

        $booking->update([
            'checked_in'    => true,
            'checked_in_at' => Carbon::now(),
            'status'        => 'checked_in',
        ]);

        return response()->json(['success' => true, 'pnr' => $pnr]);
    }

    public function boardingPass() {
        $pnr     = strtoupper(request('pnr', ''));
        $booking = Booking::with(['flight.route.origin','flight.route.destination','flight.aircraft','passenger'])
                          ->where('pnr', $pnr)->firstOrFail();

        return Inertia::render('CheckIn/BoardingPass', [
            'boarding' => [
                'pnr'           => $booking->pnr,
                'passenger'     => $booking->passenger->full_name,
                'initials'      => $booking->passenger->initials,
                'flight'        => $booking->flight->flight_number,
                'origin'        => $booking->flight->route->origin->code,
                'origin_city'   => $booking->flight->route->origin->city,
                'dest'          => $booking->flight->route->destination->code,
                'dest_city'     => $booking->flight->route->destination->city,
                'departure'     => $booking->flight->departure_at->format('d M Y H:i'),
                'arrival'       => $booking->flight->arrival_at->format('d M Y H:i'),
                'gate'          => $booking->flight->gate,
                'terminal'      => $booking->flight->terminal,
                'seat'          => $booking->seat_number,
                'class'         => $booking->class,
                'baggage'       => $booking->baggage_allowance,
                'aircraft'      => $booking->flight->aircraft->model ?? '',
                'checked_in_at' => $booking->checked_in_at?->format('d M Y H:i'),
            ]
        ]);
    }
}
