<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Route extends Model {
    use HasFactory;
    protected $fillable = ['origin_id','destination_id','distance_km','duration_minutes','base_fare','is_active'];
    public function origin()      { return $this->belongsTo(Airport::class, 'origin_id'); }
    public function destination() { return $this->belongsTo(Airport::class, 'destination_id'); }
    public function flights()     { return $this->hasMany(Flight::class); }
    public function getDurationFormattedAttribute(): string {
        $h = intdiv($this->duration_minutes, 60);
        $m = $this->duration_minutes % 60;
        return "{$h}h {$m}m";
    }
}
