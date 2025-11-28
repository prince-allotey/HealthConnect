<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Appointment;

class DoctorDataSeeder extends Seeder
{
    public function run(): void
    {
        // Create test doctors
        $doctors = [
            [
                'name' => 'Dr. Sarah Johnson',
                'email' => 'sarah@healthconnect.com',
                'password' => Hash::make('password123'),
                'role' => 'doctor',
                'phone' => '+1-555-0101',
                'specialization' => 'Cardiology',
                'bio' => 'Experienced cardiologist with over 15 years of practice. Specializes in heart disease prevention and treatment.',
                'license_number' => 'MD001234',
                'consultation_fee' => 150.00,
                'is_verified' => true,
                'verified_at' => now(),
                'availability' => [
                    'monday' => ['09:00-12:00', '14:00-17:00'],
                    'tuesday' => ['09:00-12:00', '14:00-17:00'],
                    'wednesday' => ['09:00-12:00'],
                    'thursday' => ['09:00-12:00', '14:00-17:00'],
                    'friday' => ['09:00-12:00', '14:00-17:00'],
                ]
            ],
            [
                'name' => 'Dr. Michael Chen',
                'email' => 'michael@healthconnect.com',
                'password' => Hash::make('password123'),
                'role' => 'doctor',
                'phone' => '+1-555-0102',
                'specialization' => 'Pediatrics',
                'bio' => 'Board-certified pediatrician dedicated to providing comprehensive healthcare for children and adolescents.',
                'license_number' => 'MD001235',
                'consultation_fee' => 120.00,
                'is_verified' => true,
                'verified_at' => now(),
                'availability' => [
                    'monday' => ['08:00-16:00'],
                    'tuesday' => ['08:00-16:00'],
                    'wednesday' => ['08:00-16:00'],
                    'thursday' => ['08:00-16:00'],
                    'friday' => ['08:00-14:00'],
                ]
            ],
            [
                'name' => 'Dr. Emily Williams',
                'email' => 'emily@healthconnect.com',
                'password' => Hash::make('password123'),
                'role' => 'doctor',
                'phone' => '+1-555-0103',
                'specialization' => 'Dermatology',
                'bio' => 'Dermatology specialist focusing on skin health, cosmetic procedures, and skin cancer prevention.',
                'license_number' => 'MD001236',
                'consultation_fee' => 180.00,
                'is_verified' => true,
                'verified_at' => now(),
                'availability' => [
                    'tuesday' => ['10:00-18:00'],
                    'wednesday' => ['10:00-18:00'],
                    'thursday' => ['10:00-18:00'],
                    'friday' => ['10:00-18:00'],
                    'saturday' => ['09:00-13:00'],
                ]
            ]
        ];

        foreach ($doctors as $doctorData) {
            User::firstOrCreate(
                ['email' => $doctorData['email']],
                $doctorData
            );
        }

        // Update existing appointments with proper doctor names
        $testUser = User::where('email', 'test@healthconnect.com')->first();
        if ($testUser) {
            // Update appointments to use actual doctor names
            Appointment::where('user_id', $testUser->id)->delete();
            
            // Create new appointments with verified doctors
            Appointment::create([
                'user_id' => $testUser->id,
                'doctor_name' => 'Dr. Sarah Johnson',
                'appointment_date' => now()->addDays(3),
                'appointment_time' => '10:00 AM',
                'reason' => 'Heart Check-up',
                'notes' => 'Annual cardiology screening',
                'status' => 'scheduled',
            ]);

            Appointment::create([
                'user_id' => $testUser->id,
                'doctor_name' => 'Dr. Michael Chen',
                'appointment_date' => now()->addDays(7),
                'appointment_time' => '2:30 PM',
                'reason' => 'Pediatric Consultation',
                'notes' => 'Follow-up for child health',
                'status' => 'scheduled',
            ]);

            Appointment::create([
                'user_id' => $testUser->id,
                'doctor_name' => 'Dr. Emily Williams',
                'appointment_date' => now()->subDays(10),
                'appointment_time' => '11:00 AM',
                'reason' => 'Skin Examination',
                'notes' => 'Routine dermatology check completed',
                'status' => 'completed',
            ]);
        }
    }
}