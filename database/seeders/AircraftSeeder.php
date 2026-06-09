<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AircraftSeeder extends Seeder {
    public function run(): void {
        $fleet = [
            ['registration'=>'UK-73001','model'=>'Boeing 737-800','manufacturer'=>'Boeing','total_seats'=>189,'economy_seats'=>162,'business_seats'=>27,'first_seats'=>0,'fuel_capacity'=>26020,'range_km'=>5765,'status'=>'active','last_maintenance'=>'2024-10-15'],
            ['registration'=>'UK-73002','model'=>'Boeing 737-800','manufacturer'=>'Boeing','total_seats'=>189,'economy_seats'=>162,'business_seats'=>27,'first_seats'=>0,'fuel_capacity'=>26020,'range_km'=>5765,'status'=>'active','last_maintenance'=>'2024-11-02'],
            ['registration'=>'UK-77701','model'=>'Boeing 777-300ER','manufacturer'=>'Boeing','total_seats'=>396,'economy_seats'=>304,'business_seats'=>80,'first_seats'=>12,'fuel_capacity'=>181000,'range_km'=>13650,'status'=>'active','last_maintenance'=>'2024-09-20'],
            ['registration'=>'UK-77702','model'=>'Boeing 777-300ER','manufacturer'=>'Boeing','total_seats'=>396,'economy_seats'=>304,'business_seats'=>80,'first_seats'=>12,'fuel_capacity'=>181000,'range_km'=>13650,'status'=>'maintenance','last_maintenance'=>'2024-12-01'],
            ['registration'=>'UK-78701','model'=>'Boeing 787-9','manufacturer'=>'Boeing','total_seats'=>296,'economy_seats'=>236,'business_seats'=>48,'first_seats'=>12,'fuel_capacity'=>126920,'range_km'=>14140,'status'=>'active','last_maintenance'=>'2024-10-30'],
            ['registration'=>'UK-32001','model'=>'Airbus A320-200','manufacturer'=>'Airbus','total_seats'=>180,'economy_seats'=>150,'business_seats'=>30,'first_seats'=>0,'fuel_capacity'=>26730,'range_km'=>6150,'status'=>'active','last_maintenance'=>'2024-11-15'],
            ['registration'=>'UK-32002','model'=>'Airbus A320-200','manufacturer'=>'Airbus','total_seats'=>180,'economy_seats'=>150,'business_seats'=>30,'first_seats'=>0,'fuel_capacity'=>26730,'range_km'=>6150,'status'=>'active','last_maintenance'=>'2024-10-05'],
            ['registration'=>'UK-35001','model'=>'Airbus A350-900','manufacturer'=>'Airbus','total_seats'=>369,'economy_seats'=>293,'business_seats'=>60,'first_seats'=>16,'fuel_capacity'=>158000,'range_km'=>15000,'status'=>'active','last_maintenance'=>'2024-11-25'],
            ['registration'=>'UK-38001','model'=>'Airbus A380-800','manufacturer'=>'Airbus','total_seats'=>555,'economy_seats'=>420,'business_seats'=>76,'first_seats'=>14,'fuel_capacity'=>320000,'range_km'=>15200,'status'=>'active','last_maintenance'=>'2024-08-10'],
            ['registration'=>'UK-32003','model'=>'Airbus A320neo','manufacturer'=>'Airbus','total_seats'=>180,'economy_seats'=>150,'business_seats'=>30,'first_seats'=>0,'fuel_capacity'=>26730,'range_km'=>6300,'status'=>'reserve','last_maintenance'=>'2024-07-20'],
        ];
        foreach ($fleet as $a) {
            DB::table('aircraft')->insert(array_merge($a, ['created_at'=>now(),'updated_at'=>now()]));
        }
    }
}
