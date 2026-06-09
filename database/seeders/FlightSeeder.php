<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class FlightSeeder extends Seeder {
    public function run(): void {
        $routes   = DB::table('routes')->get();
        $aircraft = DB::table('aircraft')->where('status','active')->pluck('id')->toArray();
        $gates    = ['A1','A2','A3','B1','B2','B4','C1','C2','D1','D3'];
        $counter  = 101;
        foreach ($routes as $route) {
            for ($day = 0; $day < 30; $day++) {
                $dep = Carbon::now()->subDays(15)->addDays($day)
                    ->setHour(rand(5,22))->setMinute(collect([0,15,30,45])->random())->setSecond(0);
                $arr = $dep->copy()->addMinutes($route->duration_minutes);
                $ac  = $aircraft[array_rand($aircraft)];
                $acD = DB::table('aircraft')->find($ac);
                $ep  = round($route->base_fare * rand(90,130)/100, 2);
                DB::table('flights')->insert([
                    'flight_number'     => 'SK'.$counter++,
                    'route_id'          => $route->id,
                    'aircraft_id'       => $ac,
                    'departure_at'      => $dep,
                    'arrival_at'        => $arr,
                    'delay_minutes'     => rand(0,3)===0 ? rand(15,120) : 0,
                    'status'            => $day < 15 ? 'arrived' : ($day===15 ? collect(['scheduled','boarding','delayed','departed'])->random() : 'scheduled'),
                    'gate'              => $gates[array_rand($gates)],
                    'terminal'          => rand(1,3),
                    'economy_price'     => $ep,
                    'business_price'    => round($ep * rand(25,35)/10, 2),
                    'first_price'       => round($ep * rand(55,75)/10, 2),
                    'available_economy' => rand(10, $acD->economy_seats),
                    'available_business'=> rand(0, $acD->business_seats),
                    'available_first'   => rand(0, max(1,$acD->first_seats)),
                    'created_at'        => now(), 'updated_at' => now(),
                ]);
            }
        }
    }
}
