<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\{Flight, Booking, Passenger};
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

class BookingProcessController extends Controller {

    public function seatSelection() {
        $flightId = request('flight_id');
        $flight   = Flight::with(['route.origin','route.destination','aircraft','bookings'])
                          ->findOrFail($flightId);
        $takenSeats = $flight->bookings()->whereNotIn('status',['cancelled'])->pluck('seat_number')->toArray();
        $seats      = $this->generateSeats($flight->aircraft, $takenSeats);

        return Inertia::render('Booking/SeatSelection', [
            'flight' => [
                'id'             => $flight->id,
                'number'         => $flight->flight_number,
                'origin'         => $flight->route->origin->code,
                'origin_city'    => $flight->route->origin->city,
                'dest'           => $flight->route->destination->code,
                'dest_city'      => $flight->route->destination->city,
                'departure'      => $flight->departure_at->format('d M Y H:i'),
                'arrival'        => $flight->arrival_at->format('d M Y H:i'),
                'duration'       => $flight->route->duration_formatted,
                'aircraft'       => $flight->aircraft->model,
                'economy_price'  => $flight->economy_price,
                'business_price' => $flight->business_price,
                'first_price'    => $flight->first_price,
            ],
            'seats'  => $seats,
            'search' => request()->only('passengers','class','trip_type','return_date'),
        ]);
    }

    private function generateSeats($aircraft, $takenSeats): array {
        $seats = [];
        $cols  = ['A','B','C','D','E','F'];
        for ($row = 1; $row <= 3; $row++) {
            foreach (['A','C','D','F'] as $col) {
                $seatNo  = $row.$col;
                $seats[] = ['number'=>$seatNo,'class'=>'first','taken'=>in_array($seatNo,$takenSeats),'row'=>$row,'col'=>$col];
            }
        }
        for ($row = 4; $row <= 10; $row++) {
            foreach ($cols as $col) {
                $seatNo  = $row.$col;
                $seats[] = ['number'=>$seatNo,'class'=>'business','taken'=>in_array($seatNo,$takenSeats),'row'=>$row,'col'=>$col];
            }
        }
        for ($row = 11; $row <= 35; $row++) {
            foreach ($cols as $col) {
                $seatNo  = $row.$col;
                $seats[] = ['number'=>$seatNo,'class'=>'economy','taken'=>in_array($seatNo,$takenSeats),'row'=>$row,'col'=>$col];
            }
        }
        return $seats;
    }

    public function passengerDetails() {
        $flightId = request('flight_id');
        $seatNo   = request('seat');
        $class    = request('class', 'economy');
        $flight   = Flight::with(['route.origin','route.destination'])->findOrFail($flightId);
        $price    = match($class) {
            'business' => $flight->business_price,
            'first'    => $flight->first_price,
            default    => $flight->economy_price,
        };
        return Inertia::render('Booking/PassengerDetails', [
            'flight' => [
                'id'          => $flight->id,
                'number'      => $flight->flight_number,
                'origin'      => $flight->route->origin->code,
                'origin_city' => $flight->route->origin->city,
                'dest'        => $flight->route->destination->code,
                'dest_city'   => $flight->route->destination->city,
                'departure'   => $flight->departure_at->format('d M Y H:i'),
                'arrival'     => $flight->arrival_at->format('d M Y H:i'),
                'duration'    => $flight->route->duration_formatted,
                'price'       => $price,
                'class'       => $class,
                'seat'        => $seatNo,
            ],
        ]);
    }

    public function confirm() {
        $data = request()->validate([
            'flight_id'     => 'required|exists:flights,id',
            'seat'          => 'required|string',
            'class'         => 'required|in:economy,business,first',
            'first_name'    => 'required|string|max:100',
            'last_name'     => 'required|string|max:100',
            'email'         => 'required|email',
            'phone'         => 'nullable|string',
            'passport'      => 'nullable|string',
            'date_of_birth' => 'nullable|date',
            'nationality'   => 'nullable|string',
        ]);

        $flight    = Flight::findOrFail($data['flight_id']);
        $passenger = Passenger::firstOrCreate(
            ['email' => $data['email']],
            [
                'first_name'      => $data['first_name'],
                'last_name'       => $data['last_name'],
                'phone'           => $data['phone'] ?? null,
                'passport_number' => $data['passport'] ?? null,
                'date_of_birth'   => $data['date_of_birth'] ?? null,
                'nationality'     => $data['nationality'] ?? null,
                'loyalty_tier'    => 'none',
                'loyalty_points'  => 0,
            ]
        );

        $fare  = match($data['class']) {
            'business' => $flight->business_price,
            'first'    => $flight->first_price,
            default    => $flight->economy_price,
        };

        $booking = Booking::create([
            'pnr'              => 'PNR'.strtoupper(substr(md5(uniqid()),0,6)),
            'flight_id'        => $flight->id,
            'passenger_id'     => $passenger->id,
            'user_id'          => Auth::id(),
            'class'            => $data['class'],
            'fare'             => $fare,
            'taxes'            => round($fare * 0.12, 2),
            'total'            => round($fare * 1.12, 2),
            'seat_number'      => $data['seat'],
            'status'           => 'confirmed',
            'checked_in'       => false,
            'baggage_allowance'=> match($data['class']){'economy'=>'23kg','business'=>'32kg','first'=>'40kg'},
        ]);

        return redirect()->route('booking.confirmation', ['pnr' => $booking->pnr]);
    }

    public function confirmation() {
        $pnr     = request('pnr');
        $booking = Booking::with(['flight.route.origin','flight.route.destination','passenger'])
                          ->where('pnr', $pnr)->firstOrFail();
        return Inertia::render('Booking/Confirmation', [
            'booking' => [
                'pnr'         => $booking->pnr,
                'passenger'   => $booking->passenger->full_name,
                'email'       => $booking->passenger->email,
                'flight'      => $booking->flight->flight_number,
                'origin'      => $booking->flight->route->origin->code,
                'origin_city' => $booking->flight->route->origin->city,
                'dest'        => $booking->flight->route->destination->code,
                'dest_city'   => $booking->flight->route->destination->city,
                'departure'   => $booking->flight->departure_at->format('d M Y H:i'),
                'arrival'     => $booking->flight->arrival_at->format('d M Y H:i'),
                'class'       => $booking->class,
                'seat'        => $booking->seat_number,
                'fare'        => $booking->fare,
                'taxes'       => $booking->taxes,
                'total'       => $booking->total,
                'baggage'     => $booking->baggage_allowance,
                'status'      => $booking->status,
            ],
        ]);
    }
}
