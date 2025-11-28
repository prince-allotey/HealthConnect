<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AdminAuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // For demo purposes, hardcoded admin credentials
        if ($request->email !== 'admin@healthconnect.com' || $request->password !== 'admin123') {
            throw ValidationException::withMessages([
                'email' => ['Invalid admin credentials.'],
            ]);
        }

        // Create a dummy admin user object for frontend
        $adminUser = (object) [
            'id' => 0,
            'name' => 'Admin',
            'email' => 'admin@healthconnect.com',
            'role' => 'admin'
        ];

        // Generate a special admin token
        $token = 'admin_token_' . time();

        return response()->json([
            'user' => $adminUser,
            'token' => $token,
        ]);
    }

    public function user(Request $request)
    {
        // For demo, return admin user if token starts with 'admin_token_'
        $token = $request->bearerToken();
        
        if (!$token || !str_starts_with($token, 'admin_token_')) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        return response()->json([
            'id' => 0,
            'name' => 'Admin',
            'email' => 'admin@healthconnect.com',
            'role' => 'admin'
        ]);
    }
}