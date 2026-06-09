<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Flight extends Model {
    use HasFactory;
    protected $fillable = ['flight_number','route_id','aircraft_id','departure_at','arrival_at','actual_departure','actual_arrival','delay_minutes','status','gate','terminal','economy_price','business_price','first_price','available_economy','available_business','available_first'];
    protected $casts = ['departure_at'=>'datetime','arrival_at'=>'datetime','actual_departure'=>'datetime','actual_arrival'=>'datetime'];
    public function route()    { return $this->belongsTo(Route::class); }
    public function aircraft() { return $this->belongsTo(Aircraft::class); }
    public function bookings() { return $this->hasMany(Booking::class); }
    public function getLoadFactorAttribute(): float {
        $total  = $this->aircraft->total_seats;
        $booked = $this->bookings()->whereNotIn('status',['cancelled'])->count();
        return $total > 0 ? round(($booked / $total) * 100, 1) : 0;
    }
    public function getRevenueAttribute(): float {
        return $this->bookings()->whereNotIn('status',['cancelled'])->sum('total');
    }
}
