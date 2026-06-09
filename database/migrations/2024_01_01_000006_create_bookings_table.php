<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('pnr', 10)->unique();
            $table->foreignId('flight_id')->constrained('flights');
            $table->foreignId('passenger_id')->constrained('passengers');
            $table->enum('class', ['economy','business','first']);
            $table->decimal('fare', 10, 2);
            $table->decimal('taxes', 10, 2)->default(0);
            $table->decimal('total', 10, 2);
            $table->string('seat_number')->nullable();
            $table->enum('status', ['confirmed','pending','cancelled','checked_in','boarded'])->default('confirmed');
            $table->boolean('checked_in')->default(false);
            $table->timestamp('checked_in_at')->nullable();
            $table->string('baggage_allowance')->default('23kg');
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('bookings'); }
};
