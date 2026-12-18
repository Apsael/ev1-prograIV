<?php

namespace App\Http\Controllers;

use Illuminate\View\View;

class ReservaController extends Controller
{
    public function index(): View
    {
        return view('reservas.index');
    }

    public function create(): View
    {
        return view('reservas.create');
    }
}
