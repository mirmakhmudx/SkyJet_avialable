<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BookingSeeder extends Seeder {
    public function run(): void {
        DB::table('bookings')->truncate();

        $flights    = DB::table('flights')->get();
        $passengers = DB::table('passengers')->pluck('id')->toArray();
        $classes    = ['economy','economy','economy','business','business','first'];
        $statuses   = ['confirmed','confirmed','confirmed','confirmed','checked_in','boarded','pending'];
        $seats      = ['A','B','C','D','E','F'];

        foreach ($flights as $f) {
            for ($i = 0; $i < rand(3,8); $i++) {
                $passId = $passengers[array_rand($passengers)];
                $class  = $classes[array_rand($classes)];
                $fare   = match($class) {
                    'economy'  => $f->economy_price,
                    'business' => $f->business_price,
                    'first'    => $f->first_price ?? $f->business_price * 2,
                };
                $taxes  = round($fare * 0.12, 2);
                $status = $statuses[array_rand($statuses)];

                // created_at ni so'nggi 12 oyga tarqatamiz
                $createdAt = Carbon::now()
                    ->subDays(rand(0, 365))
                    ->subHours(rand(0, 23))
                    ->subMinutes(rand(0, 59));

                try {
                    DB::table('bookings')->insert([
                        'pnr'              => 'PNR'.strtoupper(substr(md5(uniqid()),0,6)),
                        'flight_id'        => $f->id,
                        'passenger_id'     => $passId,
                        'class'            => $class,
                        'fare'             => $fare,
                        'taxes'            => $taxes,
                        'total'            => round($fare + $taxes, 2),
                        'seat_number'      => rand(1,35).$seats[rand(0,5)],
                        'status'           => $status,
                        'checked_in'       => in_array($status,['checked_in','boarded']),
                        'checked_in_at'    => in_array($status,['checked_in','boarded']) ? $createdAt->copy()->addHours(rand(1,6)) : null,
                        'baggage_allowance'=> match($class){'economy'=>'23kg','business'=>'32kg','first'=>'40kg'},
                        'created_at'       => $createdAt,
                        'updated_at'       => $createdAt,
                    ]);
                } catch (\Exception) { continue; }
            }
        }
    }
}
