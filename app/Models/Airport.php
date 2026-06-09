<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Airport extends Model {
    use HasFactory;
    protected $fillable = ['code','name','city','country','latitude','longitude','timezone','terminals','gates','hub_type'];
    public function originRoutes()      { return $this->hasMany(Route::class, 'origin_id'); }
    public function destinationRoutes() { return $this->hasMany(Route::class, 'destination_id'); }
    public function getFullNameAttribute(): string { return "{$this->code} — {$this->city}"; }
}
