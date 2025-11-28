<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Appointment;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        $user = $request->user();
        
        // Get upcoming appointments count
        $upcomingAppointments = Appointment::where('user_id', $user->id)
            ->where('appointment_date', '>=', now())
            ->count();
        
        // Get total appointments count
        $totalAppointments = Appointment::where('user_id', $user->id)->count();
        
        // Get recent appointments
        $recentAppointments = Appointment::where('user_id', $user->id)
            ->where('appointment_date', '>=', now())
            ->orderBy('appointment_date', 'asc')
            ->limit(5)
            ->get();

        return response()->json([
            'upcoming_appointments' => $upcomingAppointments,
            'total_appointments' => $totalAppointments,
            'recent_appointments' => $recentAppointments,
        ]);
    }
}
