<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\DoctorAuthController;
use App\Http\Controllers\DoctorDashboardController;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\AdminDashboardController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ChatController;

// Patient routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Doctor routes
Route::prefix('doctor')->group(function () {
    Route::post('/register', [DoctorAuthController::class, 'register']);
    Route::post('/login', [DoctorAuthController::class, 'login']);
});

// Admin routes
Route::prefix('admin')->group(function () {
    Route::post('/login', [AdminAuthController::class, 'login']);
    Route::get('/user', [AdminAuthController::class, 'user']);
    Route::get('/dashboard/stats', [AdminDashboardController::class, 'stats']);
    Route::get('/doctors/pending', [AdminDashboardController::class, 'getPendingDoctors']);
    Route::get('/doctors', [AdminDashboardController::class, 'getAllDoctors']);
    Route::post('/doctors/{id}/approve', [AdminDashboardController::class, 'approveDoctor']);
    Route::delete('/doctors/{id}/reject', [AdminDashboardController::class, 'rejectDoctor']);
    Route::get('/patients', [AdminDashboardController::class, 'getAllPatients']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Patient Dashboard
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    
    // Doctors
    Route::get('/doctors', [App\Http\Controllers\DoctorsController::class, 'index']);
    Route::get('/doctors/{id}', [App\Http\Controllers\DoctorsController::class, 'show']);
    
    // Doctor Dashboard
    Route::prefix('doctor')->group(function () {
        Route::get('/dashboard/stats', [DoctorDashboardController::class, 'stats']);
        Route::put('/profile', [DoctorDashboardController::class, 'updateProfile']);
        Route::get('/appointments', [DoctorDashboardController::class, 'getAppointments']);
        Route::put('/appointments/{id}/status', [DoctorDashboardController::class, 'updateAppointmentStatus']);
    });
    
    // Appointments (Patient)
    Route::get('/appointments', [AppointmentController::class, 'index']);
    Route::post('/appointments', [AppointmentController::class, 'store']);
    Route::get('/appointments/{id}', [AppointmentController::class, 'show']);
    Route::put('/appointments/{id}', [AppointmentController::class, 'update']);
    Route::delete('/appointments/{id}', [AppointmentController::class, 'destroy']);
    
    // Notifications
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::put('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::put('/notifications/read-all', [NotificationController::class, 'markAllAsRead']);
    Route::post('/notifications/meeting', [NotificationController::class, 'sendMeetingNotification']);
    
    // Chat
    Route::get('/chat/messages', [ChatController::class, 'getMessages']);
    Route::post('/chat/messages', [ChatController::class, 'sendMessage']);
    Route::put('/chat/messages/read', [ChatController::class, 'markMessagesAsRead']);
});
