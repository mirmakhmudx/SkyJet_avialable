<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AirportSeeder extends Seeder {
    public function run(): void {
        $airports = [
            ['code'=>'TAS','name'=>'Toshkent Xalqaro Aeroporti','city'=>'Tashkent','country'=>'Uzbekistan','latitude'=>41.2579,'longitude'=>69.2812,'timezone'=>'Asia/Tashkent','terminals'=>2,'gates'=>24,'hub_type'=>'major'],
            ['code'=>'JFK','name'=>'John F. Kennedy International','city'=>'New York','country'=>'USA','latitude'=>40.6413,'longitude'=>-73.7781,'timezone'=>'America/New_York','terminals'=>6,'gates'=>128,'hub_type'=>'major'],
            ['code'=>'LHR','name'=>'London Heathrow Airport','city'=>'London','country'=>'UK','latitude'=>51.4700,'longitude'=>-0.4543,'timezone'=>'Europe/London','terminals'=>5,'gates'=>115,'hub_type'=>'major'],
            ['code'=>'DXB','name'=>'Dubai International Airport','city'=>'Dubai','country'=>'UAE','latitude'=>25.2532,'longitude'=>55.3657,'timezone'=>'Asia/Dubai','terminals'=>3,'gates'=>164,'hub_type'=>'major'],
            ['code'=>'NRT','name'=>'Narita International Airport','city'=>'Tokyo','country'=>'Japan','latitude'=>35.7720,'longitude'=>140.3929,'timezone'=>'Asia/Tokyo','terminals'=>3,'gates'=>114,'hub_type'=>'major'],
            ['code'=>'SIN','name'=>'Singapore Changi Airport','city'=>'Singapore','country'=>'Singapore','latitude'=>1.3644,'longitude'=>103.9915,'timezone'=>'Asia/Singapore','terminals'=>4,'gates'=>200,'hub_type'=>'major'],
            ['code'=>'SYD','name'=>'Sydney Kingsford Smith Airport','city'=>'Sydney','country'=>'Australia','latitude'=>-33.9399,'longitude'=>151.1753,'timezone'=>'Australia/Sydney','terminals'=>3,'gates'=>55,'hub_type'=>'major'],
            ['code'=>'CDG','name'=>'Paris Charles de Gaulle Airport','city'=>'Paris','country'=>'France','latitude'=>49.0097,'longitude'=>2.5479,'timezone'=>'Europe/Paris','terminals'=>3,'gates'=>130,'hub_type'=>'major'],
            ['code'=>'YYZ','name'=>'Toronto Pearson International','city'=>'Toronto','country'=>'Canada','latitude'=>43.6777,'longitude'=>-79.6248,'timezone'=>'America/Toronto','terminals'=>2,'gates'=>120,'hub_type'=>'major'],
            ['code'=>'IST','name'=>'Istanbul Airport','city'=>'Istanbul','country'=>'Turkey','latitude'=>41.2753,'longitude'=>28.7519,'timezone'=>'Europe/Istanbul','terminals'=>1,'gates'=>143,'hub_type'=>'major'],
        ];
        foreach ($airports as $a) {
            DB::table('airports')->insert(array_merge($a, ['created_at'=>now(),'updated_at'=>now()]));
        }
    }
}
