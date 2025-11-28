<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Appointment;

class TestDataSeeder extends Seeder
{
    public function run(): void
    {
        // Create test user
        $user = User::firstOrCreate(
            ['email' => 'test@healthconnect.com'],
            [
                'name' => 'Test User',
                'password' => Hash::make('password123'),
            ]
        );

        // Create sample appointments
        Appointment::firstOrCreate(
            [
                'user_id' => $user->id,
                'appointment_date' => now()->addDays(3),
            ],
            [
                'doctor_name' => 'Sarah Johnson',
                'appointment_time' => '10:00 AM',
                'reason' => 'General Checkup',
                'notes' => 'Annual health screening',
                'status' => 'scheduled',
            ]
        );

        Appointment::firstOrCreate(
            [
                'user_id' => $user->id,
                'appointment_date' => now()->addDays(7),
            ],
            [
                'doctor_name' => 'Michael Chen',
                'appointment_time' => '2:30 PM',
                'reason' => 'Follow-up Consultation',
                'notes' => 'Review blood test results',
                'status' => 'scheduled',
            ]
        );

        Appointment::firstOrCreate(
            [
                'user_id' => $user->id,
                'appointment_date' => now()->subDays(10),
            ],
            [
                'doctor_name' => 'Emily Williams',
                'appointment_time' => '9:00 AM',
                'reason' => 'Dental Cleaning',
                'notes' => 'Regular cleaning completed',
                'status' => 'completed',
            ]
        );
    }
}
