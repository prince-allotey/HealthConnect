<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class AdminDashboardController extends Controller
{
    public function stats(Request $request)
    {
        $this->validateAdminToken($request);

        $totalUsers = User::count();
        $totalPatients = User::where('role', 'patient')->count();
        $totalDoctors = User::where('role', 'doctor')->where('is_verified', true)->count();
        $pendingDoctors = User::where('role', 'doctor')->where('is_verified', false)->count();

        return response()->json([
            'total_users' => $totalUsers,
            'total_patients' => $totalPatients,
            'total_doctors' => $totalDoctors,
            'pending_doctors' => $pendingDoctors,
        ]);
    }

    public function getPendingDoctors(Request $request)
    {
        $this->validateAdminToken($request);

        $pendingDoctors = User::where('role', 'doctor')
            ->where('is_verified', false)
            ->orderBy('created_at', 'desc')
            ->get([
                'id', 'name', 'email', 'phone', 'specialization', 
                'bio', 'license_number', 'consultation_fee', 'created_at'
            ]);

        return response()->json($pendingDoctors);
    }

    public function getAllDoctors(Request $request)
    {
        $this->validateAdminToken($request);

        $doctors = User::where('role', 'doctor')
            ->orderBy('created_at', 'desc')
            ->get([
                'id', 'name', 'email', 'phone', 'specialization', 
                'bio', 'license_number', 'consultation_fee', 
                'is_verified', 'verified_at', 'created_at'
            ]);

        return response()->json($doctors);
    }

    public function approveDoctor(Request $request, $id)
    {
        $this->validateAdminToken($request);

        $doctor = User::where('role', 'doctor')->findOrFail($id);
        
        $doctor->update([
            'is_verified' => true,
            'verified_at' => now(),
        ]);

        return response()->json([
            'message' => 'Doctor approved successfully',
            'doctor' => $doctor,
        ]);
    }

    public function rejectDoctor(Request $request, $id)
    {
        $this->validateAdminToken($request);

        $doctor = User::where('role', 'doctor')->findOrFail($id);
        
        // For rejection, we can either delete the record or mark as rejected
        // For this demo, we'll delete the record
        $doctorName = $doctor->name;
        $doctor->delete();

        return response()->json([
            'message' => "Doctor {$doctorName} has been rejected and removed from the system",
        ]);
    }

    public function getAllPatients(Request $request)
    {
        $this->validateAdminToken($request);

        $patients = User::where('role', 'patient')
            ->withCount('appointments')
            ->orderBy('created_at', 'desc')
            ->get([
                'id', 'name', 'email', 'phone', 'created_at'
            ]);

        return response()->json($patients);
    }

    private function validateAdminToken(Request $request)
    {
        $token = $request->bearerToken();
        
        if (!$token || !str_starts_with($token, 'admin_token_')) {
            abort(401, 'Unauthorized');
        }
    }
}