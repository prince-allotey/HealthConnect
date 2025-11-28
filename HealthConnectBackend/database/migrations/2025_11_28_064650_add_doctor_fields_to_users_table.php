<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['patient', 'doctor'])->default('patient');
            $table->string('phone')->nullable();
            $table->string('specialization')->nullable();
            $table->text('bio')->nullable();
            $table->string('license_number')->nullable();
            $table->decimal('consultation_fee', 8, 2)->nullable();
            $table->json('availability')->nullable(); // Store available time slots
            $table->string('profile_image')->nullable();
            $table->boolean('is_verified')->default(false);
            $table->timestamp('verified_at')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'role', 'phone', 'specialization', 'bio', 
                'license_number', 'consultation_fee', 'availability', 
                'profile_image', 'is_verified', 'verified_at'
            ]);
        });
    }
};
