<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Enquiry;
use Illuminate\Http\Request;

class EnquiryController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:190',
            'phone' => 'required|string|max:30',
            'country' => 'nullable|string|max:100',
            'category' => 'nullable|string|max:100',
            'education' => 'nullable|string|max:160',
            'experience' => 'nullable|string|max:160',
            'message' => 'nullable|string|max:3000',
        ]);

        $enquiry = Enquiry::create($data);

        return response()->json([
            'message' => 'Enquiry received successfully.',
            'id' => $enquiry->id
        ], 201);
    }
}
