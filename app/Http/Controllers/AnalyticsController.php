<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Booking;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AnalyticsController extends Controller {
    public function index() {
        return Inertia::render('Analytics/Index', [
            'stats'          => $this->descriptiveStats(),
            'class_dist'     => $this->classDist(),
            'route_revenue'  => $this->routeRevenue(),
            'delay_analysis' => $this->delayAnalysis(),
            'monthly_pax'    => $this->monthlyPax(),
            'eda'            => $this->edaData(),
            'sampling'       => $this->samplingData(),
            'histogram'      => $this->histogramData(),
            'boxplot'        => $this->boxplotData(),
        ]);
    }

    // EDA — dataset structure
    private function edaData(): array {
        $total = Booking::count();
        $columns = [
            ['name'=>'id',              'type'=>'Integer',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'1, 2, 3...'],
            ['name'=>'pnr',             'type'=>'String',   'nullable'=>false, 'nulls'=>0,                                          'sample'=>'PNRABC123'],
            ['name'=>'flight_id',       'type'=>'Integer',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'46, 102...'],
            ['name'=>'passenger_id',    'type'=>'Integer',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'1, 5, 12...'],
            ['name'=>'class',           'type'=>'Enum',     'nullable'=>false, 'nulls'=>0,                                          'sample'=>'economy, business, first'],
            ['name'=>'fare',            'type'=>'Decimal',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'163.80, 487.20'],
            ['name'=>'taxes',           'type'=>'Decimal',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'19.66, 58.46'],
            ['name'=>'total',           'type'=>'Decimal',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'183.46, 545.66'],
            ['name'=>'seat_number',     'type'=>'String',   'nullable'=>true,  'nulls'=>Booking::whereNull('seat_number')->count(),  'sample'=>'12A, 28F'],
            ['name'=>'status',          'type'=>'Enum',     'nullable'=>false, 'nulls'=>0,                                          'sample'=>'confirmed, cancelled'],
            ['name'=>'checked_in',      'type'=>'Boolean',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'true, false'],
            ['name'=>'baggage_allowance','type'=>'String',  'nullable'=>false, 'nulls'=>0,                                          'sample'=>'23kg, 32kg, 40kg'],
            ['name'=>'created_at',      'type'=>'DateTime', 'nullable'=>false, 'nulls'=>0,                                          'sample'=>'2026-05-31 15:00'],
        ];
        return [
            'total_rows'    => $total,
            'total_columns' => count($columns),
            'total_nulls'   => collect($columns)->sum('nulls'),
            'columns'       => $columns,
        ];
    }

    // Sampling — 10% random sample vs full dataset
    private function samplingData(): array {
        $all    = Booking::whereNotIn('status',['cancelled'])->pluck('total')->map(fn($v)=>(float)$v);
        $n      = $all->count();
        $sampleN= max(1, intval($n * 0.1));
        $sample = $all->shuffle()->take($sampleN);

        $calcStats = function($data) {
            $sorted = $data->sort()->values();
            $n      = $sorted->count();
            if ($n === 0) return [];
            $mean   = $sorted->avg();
            $median = $n % 2 === 0 ? ($sorted[$n/2-1]+$sorted[$n/2])/2 : $sorted[intdiv($n,2)];
            $variance = $sorted->reduce(fn($c,$v)=>$c+pow($v-$mean,2),0)/$n;
            return [
                'count'   => $n,
                'mean'    => round($mean,2),
                'median'  => round($median,2),
                'std_dev' => round(sqrt($variance),2),
                'min'     => round($sorted->first(),2),
                'max'     => round($sorted->last(),2),
            ];
        };

        return [
            'population' => $calcStats($all),
            'sample'     => $calcStats($sample),
            'sample_n'   => $sampleN,
            'sample_pct' => 10,
        ];
    }

    // Histogram — fare distribution by range
    private function histogramData(): array {
        $fares  = Booking::whereNotIn('status',['cancelled'])->pluck('total')->map(fn($v)=>(float)$v);
        $min    = $fares->min();
        $max    = $fares->max();
        $bins   = 10;
        $width  = ($max - $min) / $bins;
        $result = [];
        for ($i = 0; $i < $bins; $i++) {
            $lower = $min + $i * $width;
            $upper = $lower + $width;
            $count = $fares->filter(fn($v) => $v >= $lower && ($i === $bins-1 ? $v <= $upper : $v < $upper))->count();
            $result[] = [
                'range' => '$'.round($lower).'–$'.round($upper),
                'count' => $count,
                'lower' => round($lower),
                'upper' => round($upper),
            ];
        }
        return $result;
    }

    // Box plot — Q1, Q3, median, whiskers, outliers
    private function boxplotData(): array {
        $classes = ['economy','business','first'];
        $result  = [];
        foreach ($classes as $cls) {
            $vals = Booking::where('class',$cls)->whereNotIn('status',['cancelled'])
                           ->pluck('total')->map(fn($v)=>(float)$v)->sort()->values();
            $n    = $vals->count();
            if ($n === 0) continue;
            $q1   = $vals[intdiv($n,4)];
            $q3   = $vals[intdiv($n*3,4)];
            $iqr  = $q3 - $q1;
            $med  = $n%2===0 ? ($vals[$n/2-1]+$vals[$n/2])/2 : $vals[intdiv($n,2)];
            $lFence = $q1 - 1.5*$iqr;
            $uFence = $q3 + 1.5*$iqr;
            $outliers = $vals->filter(fn($v)=>$v<$lFence||$v>$uFence)->values()->toArray();
            $result[] = [
                'class'    => $cls,
                'min'      => round($vals->filter(fn($v)=>$v>=$lFence)->first()??$vals->first(),2),
                'q1'       => round($q1,2),
                'median'   => round($med,2),
                'q3'       => round($q3,2),
                'max'      => round($vals->filter(fn($v)=>$v<=$uFence)->last()??$vals->last(),2),
                'outliers' => array_slice(array_map(fn($v)=>round($v,2),$outliers),0,10),
                'iqr'      => round($iqr,2),
                'mean'     => round($vals->avg(),2),
            ];
        }
        return $result;
    }

    // Descriptive stats
    private function descriptiveStats(): array {
        $fares = Booking::whereNotIn('status',['cancelled'])->pluck('total')->sort()->values();
        $n     = $fares->count();
        if ($n === 0) return [];
        $mean  = $fares->avg();
        $median= $n%2===0?($fares[$n/2-1]+$fares[$n/2])/2:$fares[intdiv($n,2)];
        $variance=$fares->reduce(fn($c,$v)=>$c+pow($v-$mean,2),0)/$n;
        $q1=$fares[intdiv($n,4)];$q3=$fares[intdiv($n*3,4)];$iqr=$q3-$q1;
        // Mode — most frequent price range
        $mode = Booking::whereNotIn('status',['cancelled'])
            ->selectRaw('ROUND(total/50)*50 as bucket, COUNT(*) as cnt')
            ->groupBy('bucket')->orderByDesc('cnt')->first();
        return [
            'mean'=>round($mean,2),'median'=>round($median,2),
            'mode'=>$mode?'~$'.$mode->bucket:null,
            'std_dev'=>round(sqrt($variance),2),'variance'=>round($variance,2),
            'min'=>round($fares->first(),2),'max'=>round($fares->last(),2),
            'range'=>round($fares->last()-$fares->first(),2),
            'q1'=>round($q1,2),'q3'=>round($q3,2),'iqr'=>round($iqr,2),
            'count'=>$n,
            'outlier_lower'=>round($q1-1.5*$iqr,2),
            'outlier_upper'=>round($q3+1.5*$iqr,2),
        ];
    }

    private function classDist(): array {
        return Booking::selectRaw('class, COUNT(*) as count, SUM(total) as revenue')
            ->whereNotIn('status',['cancelled'])->groupBy('class')->get()->toArray();
    }

    private function routeRevenue(): array {
        return DB::table('bookings')
            ->join('flights','bookings.flight_id','=','flights.id')
            ->join('routes','flights.route_id','=','routes.id')
            ->join('airports as o','routes.origin_id','=','o.id')
            ->join('airports as d','routes.destination_id','=','d.id')
            ->selectRaw("CONCAT(o.code,' → ',d.code) as route, SUM(bookings.total) as revenue, COUNT(*) as bookings")
            ->whereNotIn('bookings.status',['cancelled'])
            ->groupBy('routes.id','o.code','d.code')
            ->orderByDesc('revenue')->limit(8)->get()->toArray();
    }

    private function delayAnalysis(): array {
        return DB::table('flights')
            ->join('routes','flights.route_id','=','routes.id')
            ->join('airports as o','routes.origin_id','=','o.id')
            ->join('airports as d','routes.destination_id','=','d.id')
            ->selectRaw("CONCAT(o.code,'→',d.code) as route, AVG(flights.delay_minutes) as avg_delay, MAX(flights.delay_minutes) as max_delay, COUNT(*) as flights")
            ->groupBy('routes.id','o.code','d.code')
            ->orderByDesc('avg_delay')->limit(8)->get()->toArray();
    }

    private function monthlyPax(): array {
        return Booking::selectRaw("TO_CHAR(created_at,'YYYY-MM') as month, COUNT(*) as passengers")
            ->whereNotIn('status',['cancelled'])
            ->where('created_at','>=',Carbon::now()->subMonths(12))
            ->groupBy('month')->orderBy('month')->get()->toArray();
    }
}
