<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('aircraft', function (Blueprint $table) {
            $table->id();
            $table->string('registration')->unique();
            $table->string('model');
            $table->string('manufacturer');
            $table->integer('total_seats');
            $table->integer('economy_seats');
            $table->integer('business_seats');
            $table->integer('first_seats')->default(0);
            $table->decimal('fuel_capacity', 10, 2);
            $table->decimal('range_km', 10, 2);
            $table->enum('status', ['active','maintenance','reserve'])->default('active');
            $table->date('last_maintenance');
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('aircraft'); }
};
