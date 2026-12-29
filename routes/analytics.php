<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\Analytics\AnalyticsController;

Route::middleware(['auth','admin'])->prefix('admin/wcms/analytics')->name('admin.analytics.')->group(function () {
    Route::get('/', [AnalyticsController::class,'overview'])->name('overview');
    Route::get('/pages', [AnalyticsController::class,'pages'])->name('pages');
    Route::get('/page', [AnalyticsController::class,'page'])->name('page');
    Route::get('/visitors', [AnalyticsController::class,'visitors'])->name('visitors');
    Route::get('/sources', [AnalyticsController::class,'sources'])->name('sources');
});
