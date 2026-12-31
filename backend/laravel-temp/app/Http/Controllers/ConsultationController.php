<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use Illuminate\Http\Request;

class ConsultationController extends Controller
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
            'date' => 'nullable|date',
            'message' => 'nullable|string|max:3000',
        ]);

        $consultation = Consultation::create($data);

        return response()->json([
            'message' => 'Consultation request received successfully.',
            'id' => $consultation->id
        ], 201);
    }
}