<?php
namespace App\Http\Controllers;
use App\Models\{Booking, Flight, Passenger};
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Barryvdh\DomPDF\Facade\Pdf;

class ReportController extends Controller {

    public function generate() {
        $type  = request('type', 'monthly');  // daily, monthly, yearly
        $date  = request('date', now()->format('Y-m'));

        [$start, $end, $label] = match($type) {
            'daily'   => [
                Carbon::parse($date)->startOfDay(),
                Carbon::parse($date)->endOfDay(),
                'Daily Report — '.Carbon::parse($date)->format('d M Y'),
            ],
            'yearly'  => [
                Carbon::parse($date)->startOfYear(),
                Carbon::parse($date)->endOfYear(),
                'Annual Report — '.Carbon::parse($date)->format('Y'),
            ],
            default   => [
                Carbon::parse($date)->startOfMonth(),
                Carbon::parse($date)->endOfMonth(),
                'Monthly Report — '.Carbon::parse($date)->format('F Y'),
            ],
        };

        $bookings = Booking::with(['flight.route.origin','flight.route.destination','passenger'])
            ->whereBetween('created_at', [$start, $end])
            ->whereNotIn('status',['cancelled'])
            ->get();

        $cancelled = Booking::whereBetween('created_at', [$start, $end])
            ->where('status','cancelled')->count();

        $revenue     = $bookings->sum('total');
        $totalFares  = $bookings->pluck('total')->sort()->values();
        $n           = $totalFares->count();
        $mean        = $n > 0 ? $totalFares->avg() : 0;
        $median      = $n > 0 ? ($n%2===0 ? ($totalFares[$n/2-1]+$totalFares[$n/2])/2 : $totalFares[intdiv($n,2)]) : 0;
        $variance    = $n > 0 ? $totalFares->reduce(fn($c,$v)=>$c+pow($v-$mean,2),0)/$n : 0;
        $std         = sqrt($variance);
        $q1          = $n > 0 ? $totalFares[intdiv($n,4)] : 0;
        $q3          = $n > 0 ? $totalFares[intdiv($n*3,4)] : 0;

        $byClass = $bookings->groupBy('class')->map(fn($g)=>[
            'count'   => $g->count(),
            'revenue' => $g->sum('total'),
        ]);

        $topRoutes = $bookings->groupBy(fn($b)=>
            $b->flight->route->origin->code.' → '.$b->flight->route->destination->code
        )->map(fn($g)=>['count'=>$g->count(),'revenue'=>$g->sum('total')])
         ->sortByDesc('revenue')->take(5);

        $flights = Flight::whereBetween('departure_at', [$start, $end])->get();

        $data = [
            'label'      => $label,
            'type'       => $type,
            'period'     => $date,
            'generated'  => now()->format('d M Y H:i'),
            'bookings'   => $bookings->count(),
            'cancelled'  => $cancelled,
            'revenue'    => $revenue,
            'flights'    => $flights->count(),
            'passengers' => $bookings->pluck('passenger_id')->unique()->count(),
            'stats' => [
                'mean'    => round($mean,2),
                'median'  => round($median,2),
                'std_dev' => round($std,2),
                'min'     => round($totalFares->first()??0,2),
                'max'     => round($totalFares->last()??0,2),
                'q1'      => round($q1,2),
                'q3'      => round($q3,2),
                'iqr'     => round($q3-$q1,2),
            ],
            'by_class'   => $byClass,
            'top_routes' => $topRoutes,
            'recent_bookings' => $bookings->take(20),
        ];

        $pdf = Pdf::loadView('reports.analytics', $data)
                  ->setPaper('a4','portrait');

        return $pdf->download("skyjet-{$type}-report-{$date}.pdf");
    }
}
