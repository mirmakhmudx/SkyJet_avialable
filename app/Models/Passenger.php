<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Passenger extends Model {
    use HasFactory;
    protected $fillable = ['first_name','last_name','email','phone','passport_number','date_of_birth','nationality','loyalty_tier','loyalty_points'];
    protected $casts = ['date_of_birth' => 'date'];
    public function bookings() { return $this->hasMany(Booking::class); }
    public function getFullNameAttribute(): string  { return "{$this->first_name} {$this->last_name}"; }
    public function getInitialsAttribute(): string  { return strtoupper(substr($this->first_name,0,1).substr($this->last_name,0,1)); }
}
