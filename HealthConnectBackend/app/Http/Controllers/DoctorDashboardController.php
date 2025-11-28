<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Appointment;
use App\Models\User;
use Carbon\Carbon;

class DoctorDashboardController extends Controller
{
    public function stats(Request $request)
    {
        $doctor = $request->user();
        
        // Get appointments for this doctor
        $todayAppointments = Appointment::where('doctor_id', $doctor->id)
            ->whereDate('appointment_date', today())
            ->count();
        
        $upcomingAppointments = Appointment::where('doctor_id', $doctor->id)
            ->where('appointment_date', '>=', today())
            ->count();
        
        $totalPatients = Appointment::where('doctor_id', $doctor->id)
            ->distinct('user_id')
            ->count();
        
        $monthlyEarnings = Appointment::where('doctor_id', $doctor->id)
            ->where('status', 'completed')
            ->whereMonth('appointment_date', now()->month)
            ->count() * $doctor->consultation_fee;

        // Get recent appointments
        $recentAppointments = Appointment::where('doctor_id', $doctor->id)
            ->where('appointment_date', '>=', now())
            ->orderBy('appointment_date', 'asc')
            ->orderBy('appointment_time', 'asc')
            ->with('user:id,name,email,phone')
            ->limit(5)
            ->get();

        return response()->json([
            'today_appointments' => $todayAppointments,
            'upcoming_appointments' => $upcomingAppointments,
            'total_patients' => $totalPatients,
            'monthly_earnings' => $monthlyEarnings,
            'recent_appointments' => $recentAppointments,
        ]);
    }

    public function updateProfile(Request $request)
    {
        $doctor = $request->user();
        
        $validated = $request->validate([
            'bio' => 'nullable|string|max:1000',
            'consultation_fee' => 'required|numeric|min:0',
            'availability' => 'nullable|array',
        ]);

        $doctor->update($validated);

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $doctor,
        ]);
    }

    public function getAppointments(Request $request)
    {
        $doctor = $request->user();
        
        $appointments = Appointment::where('doctor_name', $doctor->name)
            ->with('user:id,name,email,phone')
            ->orderBy('appointment_date', 'desc')
            ->orderBy('appointment_time', 'desc')
            ->get();

        return response()->json($appointments);
    }

    public function updateAppointmentStatus(Request $request, $id)
    {
        $doctor = $request->user();
        
        $validated = $request->validate([
            'status' => 'required|in:scheduled,completed,cancelled',
            'notes' => 'nullable|string',
        ]);

        $appointment = Appointment::where('doctor_name', $doctor->name)
            ->findOrFail($id);

        $appointment->update($validated);

        return response()->json([
            'message' => 'Appointment status updated successfully',
            'appointment' => $appointment->load('user:id,name,email,phone'),
        ]);
    }
}