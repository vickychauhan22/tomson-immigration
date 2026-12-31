<?php
use App\Http\Controllers\Api\AdminDataController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EnquiryController;
use App\Http\Controllers\ConsultationController;
use App\Http\Controllers\Api\AdminAuthController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Enquiry API
Route::post('/enquiries', [EnquiryController::class, 'store']);

// Consultation API
Route::post('/consultations', [ConsultationController::class, 'store']);

// Admin Authentication
Route::post('/admin/login', [AdminAuthController::class, 'login']);
Route::post('/admin/logout', [AdminAuthController::class, 'logout'])->middleware('auth:sanctum');
// Protected Admin Dashboard APIs
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('/enquiries', [AdminDataController::class, 'enquiries']);
    Route::get('/consultations', [AdminDataController::class, 'consultations']);
});