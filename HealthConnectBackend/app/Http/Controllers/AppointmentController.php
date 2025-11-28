<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    public function index(Request $request)
    {
        $appointments = Appointment::where('user_id', $request->user()->id)
            ->with('doctor:id,name,specialization')
            ->orderBy('appointment_date', 'desc')
            ->get();

        return response()->json($appointments);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'doctor_id' => 'required|exists:users,id',
            'appointment_date' => 'required|date|after:now',
            'appointment_time' => 'required|string',
            'communication_mode' => 'required|in:video,audio,text',
            'reason' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        // Get doctor name for backward compatibility
        $doctor = \App\Models\User::findOrFail($validated['doctor_id']);
        
        $appointment = Appointment::create([
            'user_id' => $request->user()->id,
            'doctor_id' => $validated['doctor_id'],
            'doctor_name' => $doctor->name,
            'appointment_date' => $validated['appointment_date'],
            'appointment_time' => $validated['appointment_time'],
            'communication_mode' => $validated['communication_mode'],
            'reason' => $validated['reason'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'status' => 'scheduled',
        ]);

        $appointment->load('doctor:id,name,specialization');
        return response()->json($appointment, 201);
    }

    public function show($id, Request $request)
    {
        $appointment = Appointment::where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json($appointment);
    }

    public function update(Request $request, $id)
    {
        $appointment = Appointment::where('user_id', $request->user()->id)
            ->findOrFail($id);

        $validated = $request->validate([
            'doctor_name' => 'sometimes|required|string|max:255',
            'appointment_date' => 'sometimes|required|date',
            'appointment_time' => 'sometimes|required|string',
            'reason' => 'nullable|string',
            'notes' => 'nullable|string',
            'status' => 'sometimes|in:scheduled,completed,cancelled',
        ]);

        $appointment->update($validated);

        return response()->json($appointment);
    }

    public function destroy($id, Request $request)
    {
        $appointment = Appointment::where('user_id', $request->user()->id)
            ->findOrFail($id);

        $appointment->delete();

        return response()->json(['message' => 'Appointment deleted successfully']);
    }
}
