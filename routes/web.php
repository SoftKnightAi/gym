<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
    Route::get('booking', BookingController::class)->name('booking');
    Route::get('admin', AdminController::class)->name('admin');
    Route::post('admin/members', [AdminController::class, 'store'])->name('admin.members.store');
});

require __DIR__.'/settings.php';
