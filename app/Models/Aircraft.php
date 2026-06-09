<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Aircraft extends Model {
    use HasFactory;
    protected $fillable = ['registration','model','manufacturer','total_seats','economy_seats','business_seats','first_seats','fuel_capacity','range_km','status','last_maintenance'];
    protected $casts = ['last_maintenance' => 'date'];
    public function flights() { return $this->hasMany(Flight::class); }
}
