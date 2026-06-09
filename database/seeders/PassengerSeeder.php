<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PassengerSeeder extends Seeder {
    public function run(): void {
        $passengers = [
            ['Aziz','Karimov','aziz.karimov@email.com','+998901234567','AA123456','1990-05-15','Uzbek','platinum',8400],
            ['Amelia','Watson','amelia.watson@email.com','+447700123456','GH789012','1985-08-22','British','gold',5200],
            ['Omar','Hassan','omar.hassan@email.com','+971501234567','EM345678','1992-03-10','Emirati','silver',2100],
            ['Yuki','Tanaka','yuki.tanaka@email.com','+810312345678','JP901234','1988-11-30','Japanese','gold',4800],
            ['Sophie','Martin','sophie.martin@email.com','+33612345678','FR567890','1995-07-04','French','silver',1800],
            ['Mia','Johnson','mia.johnson@email.com','+12125551234','US234567','1993-01-20','American','none',320],
            ['Chris','Brown','chris.brown@email.com','+14165559876','CA890123','1987-09-14','Canadian','silver',2600],
            ['Olivia','Watson','olivia.watson@email.com','+61291234567','AU456789','1996-04-28','Australian','gold',3900],
            ['Leo','Fischer','leo.fischer@email.com','+4930123456','DE012345','1991-12-05','German','none',180],
            ['Sara','Ali','sara.ali@email.com','+6583456789','SG678901','1994-06-17','Singaporean','platinum',7200],
            ['James','Kim','james.kim@email.com','+12025551234','US111222','1989-02-28','American','gold',5100],
            ['Lena','Muller','lena.muller@email.com','+4989123456','DE333444','1997-10-11','German','none',560],
            ['David','Park','david.park@email.com','+821012345678','KR555666','1986-08-03','Korean','silver',3200],
            ['Emma','Taylor','emma.taylor@email.com','+447911123456','GB777888','1993-05-22','British','gold',4400],
            ['Mohammed','Al-Rashid','m.alrashid@email.com','+97143456789','AE999000','1988-01-15','Emirati','platinum',9100],
        ];
        foreach ($passengers as $p) {
            DB::table('passengers')->insert([
                'first_name'=>$p[0],'last_name'=>$p[1],'email'=>$p[2],'phone'=>$p[3],
                'passport_number'=>$p[4],'date_of_birth'=>$p[5],'nationality'=>$p[6],
                'loyalty_tier'=>$p[7],'loyalty_points'=>$p[8],
                'created_at'=>now(),'updated_at'=>now(),
            ]);
        }
    }
}
