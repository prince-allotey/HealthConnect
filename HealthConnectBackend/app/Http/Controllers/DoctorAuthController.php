<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class DoctorAuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'phone' => 'required|string|max:20',
            'specialization' => 'required|string|max:255',
            'bio' => 'nullable|string|max:1000',
            'license_number' => 'required|string|max:50|unique:users',
            'consultation_fee' => 'required|numeric|min:0',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'doctor',
            'phone' => $validated['phone'],
            'specialization' => $validated['specialization'],
            'bio' => $validated['bio'],
            'license_number' => $validated['license_number'],
            'consultation_fee' => $validated['consultation_fee'],
            'is_verified' => false, // Doctors need admin verification
        ]);

        return response()->json([
            'message' => 'Doctor registration submitted successfully. Your account will be verified by our admin team.',
            'user' => $user->only(['id', 'name', 'email', 'specialization', 'is_verified']),
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)
            ->where('role', 'doctor')
            ->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        if (!$user->is_verified) {
            throw ValidationException::withMessages([
                'email' => ['Your doctor account is pending verification. Please contact admin.'],
            ]);
        }

        $token = $user->createToken('doctor_auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }
}