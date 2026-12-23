<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EnquiryController;
use App\Http\Controllers\Api\ConsultationController;

Route::post('/enquiries', [EnquiryController::class, 'store']);
Route::post('/consultations', [ConsultationController::class, 'store']);
// Protect all admin routes with auth:sanctum + an admin role middleware before production.
