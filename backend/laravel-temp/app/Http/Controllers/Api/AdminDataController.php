<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Enquiry;
use App\Models\Consultation;

class AdminDataController extends Controller
{
    public function enquiries(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Admin access required.'
            ], 403);
        }

        return response()->json([
            'message' => 'Enquiries fetched successfully.',
            'data' => Enquiry::latest()->paginate(20)
        ]);
    }

    public function consultations(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Admin access required.'
            ], 403);
        }

        return response()->json([
            'message' => 'Consultations fetched successfully.',
            'data' => Consultation::latest()->paginate(20)
        ]);
    }
}
