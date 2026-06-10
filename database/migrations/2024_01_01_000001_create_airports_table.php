<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('airports', function (Blueprint $table) {
            $table->id();
            $table->string('code', 3)->unique();
            $table->string('icao', 4)->nullable()->index();
            $table->string('name');
            $table->string('city');
            $table->string('country');
            $table->decimal('latitude', 10, 7);
            $table->decimal('longitude', 10, 7);
            $table->string('timezone');
            $table->integer('terminals')->default(1);
            $table->integer('gates')->default(10);
            $table->enum('hub_type', ['major','regional','local'])->default('regional');
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('airports'); }
};
