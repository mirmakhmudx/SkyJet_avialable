<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('flights', function (Blueprint $table) {
            $table->id();
            $table->string('flight_number')->unique();
            $table->foreignId('route_id')->constrained('routes');
            $table->foreignId('aircraft_id')->constrained('aircraft');
            $table->dateTime('departure_at');
            $table->dateTime('arrival_at');
            $table->dateTime('actual_departure')->nullable();
            $table->dateTime('actual_arrival')->nullable();
            $table->integer('delay_minutes')->default(0);
            $table->enum('status', ['scheduled','boarding','departed','arrived','delayed','cancelled'])->default('scheduled');
            $table->string('gate')->nullable();
            $table->string('terminal')->nullable();
            $table->decimal('economy_price', 10, 2);
            $table->decimal('business_price', 10, 2);
            $table->decimal('first_price', 10, 2)->nullable();
            $table->integer('available_economy')->default(0);
            $table->integer('available_business')->default(0);
            $table->integer('available_first')->default(0);
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('flights'); }
};
