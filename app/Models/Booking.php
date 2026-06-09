<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Booking extends Model {
    use HasFactory;
    protected $fillable = ['pnr','flight_id','passenger_id','class','fare','taxes','total','seat_number','status','checked_in','checked_in_at','baggage_allowance'];
    protected $casts = ['checked_in' => 'boolean', 'checked_in_at' => 'datetime'];
    public function flight()    { return $this->belongsTo(Flight::class); }
    public function passenger() { return $this->belongsTo(Passenger::class); }
    protected static function booted(): void {
        static::creating(function ($b) {
            if (empty($b->pnr)) {
                $b->pnr = 'PNR'.strtoupper(substr(md5(uniqid()),0,6));
            }
        });
    }
}
