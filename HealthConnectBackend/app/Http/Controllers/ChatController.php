<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Message;
use App\Models\Appointment;
use App\Models\User;

class ChatController extends Controller
{
    public function getMessages(Request $request)
    {
        $validated = $request->validate([
            'appointment_id' => 'required|exists:appointments,id'
        ]);

        $appointment = Appointment::findOrFail($validated['appointment_id']);
        $user = $request->user();

        // Verify user is part of this appointment
        if ($user->id !== $appointment->user_id && $user->id !== $appointment->doctor_id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $messages = Message::where('appointment_id', $appointment->id)
            ->with('sender:id,name,role')
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json($messages);
    }

    public function sendMessage(Request $request)
    {
        $validated = $request->validate([
            'appointment_id' => 'required|exists:appointments,id',
            'message' => 'required|string|max:1000',
            'message_type' => 'in:text,image,file'
        ]);

        $appointment = Appointment::findOrFail($validated['appointment_id']);
        $user = $request->user();

        // Verify user is part of this appointment
        if ($user->id !== $appointment->user_id && $user->id !== $appointment->doctor_id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $message = Message::create([
            'appointment_id' => $appointment->id,
            'sender_id' => $user->id,
            'message' => $validated['message'],
            'message_type' => $validated['message_type'] ?? 'text'
        ]);

        $message->load('sender:id,name,role');

        return response()->json($message, 201);
    }

    public function markMessagesAsRead(Request $request)
    {
        $validated = $request->validate([
            'appointment_id' => 'required|exists:appointments,id'
        ]);

        $appointment = Appointment::findOrFail($validated['appointment_id']);
        $user = $request->user();

        // Mark messages as read for the current user
        Message::where('appointment_id', $appointment->id)
            ->where('sender_id', '!=', $user->id)
            ->update(['is_read' => true]);

        return response()->json(['message' => 'Messages marked as read']);
    }
}