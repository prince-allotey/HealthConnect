<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class DoctorsController extends Controller
{
    public function index()
    {
        $doctors = User::where('role', 'doctor')
            ->where('is_verified', true)
            ->select([
                'id', 
                'name', 
                'email',
                'specialization', 
                'bio', 
                'consultation_fee', 
                'availability',
                'profile_image'
            ])
            ->orderBy('name')
            ->get();

        return response()->json($doctors);
    }

    public function show($id)
    {
        $doctor = User::where('role', 'doctor')
            ->where('is_verified', true)
            ->select([
                'id', 
                'name', 
                'email',
                'specialization', 
                'bio', 
                'consultation_fee', 
                'availability',
                'profile_image'
            ])
            ->findOrFail($id);

        return response()->json($doctor);
    }
}