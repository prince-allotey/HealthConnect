<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Notification;
use App\Models\User;
use App\Models\Appointment;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $notifications = Notification::where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->limit(20)
            ->get();

        return response()->json($notifications);
    }

    public function markAsRead(Request $request, $id)
    {
        $notification = Notification::where('user_id', $request->user()->id)
            ->findOrFail($id);
        
        $notification->update(['is_read' => true]);

        return response()->json(['message' => 'Notification marked as read']);
    }

    public function markAllAsRead(Request $request)
    {
        Notification::where('user_id', $request->user()->id)
            ->update(['is_read' => true]);

        return response()->json(['message' => 'All notifications marked as read']);
    }

    public function sendMeetingNotification(Request $request)
    {
        $validated = $request->validate([
            'appointment_id' => 'required|exists:appointments,id',
            'message' => 'required|string',
            'type' => 'required|in:meeting_started,meeting_reminder,meeting_ended'
        ]);

        $appointment = Appointment::with(['user', 'doctor'])->findOrFail($validated['appointment_id']);
        
        // Determine recipient based on who's sending
        $sender = $request->user();
        $recipient = $sender->role === 'doctor' ? $appointment->user : $appointment->doctor;

        Notification::create([
            'user_id' => $recipient->id,
            'type' => $validated['type'],
            'title' => $this->getNotificationTitle($validated['type'], $sender->role),
            'message' => $validated['message'],
            'data' => [
                'appointment_id' => $appointment->id,
                'sender_name' => $sender->name,
                'communication_mode' => $appointment->communication_mode
            ]
        ]);

        return response()->json(['message' => 'Notification sent successfully']);
    }

    private function getNotificationTitle($type, $senderRole)
    {
        $prefix = $senderRole === 'doctor' ? 'Dr.' : 'Patient';
        
        switch ($type) {
            case 'meeting_started':
                return $prefix . ' has started the consultation';
            case 'meeting_reminder':
                return 'Upcoming consultation reminder';
            case 'meeting_ended':
                return 'Consultation has ended';
            default:
                return 'Consultation notification';
        }
    }
}