<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Booking;

class BookingController extends Controller {
    public function index() {
        $bookings = Booking::with(['flight.route.origin','flight.route.destination','passenger'])
            ->when(request('pnr'),    fn($q,$p)=>$q->where('pnr','like',"%{$p}%"))
            ->when(request('status'), fn($q,$s)=>$q->where('status',$s))
            ->when(request('class'),  fn($q,$c)=>$q->where('class',$c))
            ->orderByDesc('created_at')->paginate(20)->withQueryString();
        $bookings->getCollection()->transform(fn($b)=>[
            'id'=>$b->id,'pnr'=>$b->pnr,'passenger'=>$b->passenger->full_name,'initials'=>$b->passenger->initials,
            'email'=>$b->passenger->email,'loyalty'=>$b->passenger->loyalty_tier,
            'flight'=>$b->flight->flight_number,'origin'=>$b->flight->route->origin->code,'destination'=>$b->flight->route->destination->code,
            'departure'=>$b->flight->departure_at->format('d M H:i'),'class'=>$b->class,'seat'=>$b->seat_number,
            'fare'=>$b->fare,'taxes'=>$b->taxes,'total'=>$b->total,'status'=>$b->status,'checked_in'=>$b->checked_in,'baggage'=>$b->baggage_allowance,
        ]);
        return Inertia::render('Bookings/Index', ['bookings'=>$bookings,'filters'=>request()->only('pnr','status','class')]);
    }
    public function search() {
        $pnr = strtoupper(request('pnr',''));
        if (!$pnr) return response()->json(['booking'=>null]);
        $b = Booking::with(['flight.route.origin','flight.route.destination','passenger'])->where('pnr',$pnr)->first();
        return response()->json(['booking'=> $b ? [
            'pnr'=>$b->pnr,'passenger'=>$b->passenger->full_name,'initials'=>$b->passenger->initials,
            'email'=>$b->passenger->email,'loyalty'=>$b->passenger->loyalty_tier,
            'flight'=>$b->flight->flight_number,'origin'=>$b->flight->route->origin->code,
            'origin_city'=>$b->flight->route->origin->city,'destination'=>$b->flight->route->destination->code,
            'dest_city'=>$b->flight->route->destination->city,
            'departure'=>$b->flight->departure_at->format('d M Y H:i'),'arrival'=>$b->flight->arrival_at->format('d M Y H:i'),
            'class'=>$b->class,'seat'=>$b->seat_number,'fare'=>$b->fare,'taxes'=>$b->taxes,
            'total'=>$b->total,'status'=>$b->status,'baggage'=>$b->baggage_allowance,
        ] : null]);
    }
}
