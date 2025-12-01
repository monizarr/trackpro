<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Role;
use Illuminate\Http\Request;

class PekerjaController extends Controller
{

    public function index(Request $request)
    {
        $jabatan = $request->query('jabatan');

        if ($jabatan) {
            $data = User::where('role_id', $jabatan)->with('role')->get();
            return response()->json(['data' => $data]);
        }

        $pekerja = User::with('role')->get();
        return response()->json(['data' => $pekerja]);
    }

    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
