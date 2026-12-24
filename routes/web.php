<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::inertia('booking', 'booking')->name('booking');
    Route::inertia('admin', 'admin')->name('admin');
});

require __DIR__.'/settings.php';
