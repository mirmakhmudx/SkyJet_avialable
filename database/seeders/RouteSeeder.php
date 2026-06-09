<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RouteSeeder extends Seeder {
    public function run(): void {
        $map = DB::table('airports')->pluck('id','code');
        $routes = [
            ['from'=>'TAS','to'=>'LHR','km'=>5970,'min'=>510,'fare'=>320],
            ['from'=>'TAS','to'=>'DXB','km'=>2700,'min'=>225,'fare'=>180],
            ['from'=>'TAS','to'=>'IST','km'=>3250,'min'=>270,'fare'=>210],
            ['from'=>'LHR','to'=>'JFK','km'=>5570,'min'=>420,'fare'=>350],
            ['from'=>'LHR','to'=>'DXB','km'=>5500,'min'=>390,'fare'=>340],
            ['from'=>'LHR','to'=>'NRT','km'=>9560,'min'=>690,'fare'=>520],
            ['from'=>'LHR','to'=>'SIN','km'=>10840,'min'=>780,'fare'=>560],
            ['from'=>'DXB','to'=>'SIN','km'=>5840,'min'=>420,'fare'=>380],
            ['from'=>'DXB','to'=>'JFK','km'=>11040,'min'=>810,'fare'=>580],
            ['from'=>'DXB','to'=>'SYD','km'=>12060,'min'=>870,'fare'=>620],
            ['from'=>'JFK','to'=>'YYZ','km'=>550,'min'=>90,'fare'=>120],
            ['from'=>'JFK','to'=>'CDG','km'=>5830,'min'=>435,'fare'=>360],
            ['from'=>'SIN','to'=>'NRT','km'=>5320,'min'=>390,'fare'=>340],
            ['from'=>'SIN','to'=>'SYD','km'=>6310,'min'=>465,'fare'=>400],
            ['from'=>'CDG','to'=>'DXB','km'=>5240,'min'=>390,'fare'=>330],
            ['from'=>'NRT','to'=>'SYD','km'=>7820,'min'=>570,'fare'=>480],
        ];
        foreach ($routes as $r) {
            DB::table('routes')->insert([
                'origin_id'=>$map[$r['from']],'destination_id'=>$map[$r['to']],
                'distance_km'=>$r['km'],'duration_minutes'=>$r['min'],
                'base_fare'=>$r['fare'],'is_active'=>true,
                'created_at'=>now(),'updated_at'=>now(),
            ]);
        }
    }
}
