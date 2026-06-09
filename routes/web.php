<?php
use App\Http\Controllers\{GraphComparisonController,ReroutingController,ReportController,AdminController,ProfileDashboardController,CheckInController,BookingProcessController,SearchController,DashboardController,FlightController,BookingController,AnalyticsController,ForecastingController,RouteController};
use Illuminate\Support\Facades\Route;

Route::get('/',            [DashboardController::class,'index'])->name('dashboard');
Route::get('/flights',     [FlightController::class,'index'])->name('flights.index');
Route::get('/flights/{flight}', [FlightController::class,'show'])->name('flights.show');
Route::get('/bookings',    [BookingController::class,'index'])->name('bookings.index');
Route::get('/bookings/search', [BookingController::class,'search'])->name('bookings.search');
Route::get('/analytics',   [AnalyticsController::class,'index'])->name('analytics.index');
Route::get('/forecasting', [ForecastingController::class,'index'])->name('forecasting.index');
Route::get('/routes',      [RouteController::class,'index'])->name('routes.index');

Route::get('/search',        [SearchController::class,'index'])->name('search.index');
Route::get('/search/results',[SearchController::class,'search'])->name('search.results');

Route::get('/booking/seats',        [BookingProcessController::class,'seatSelection'])->name('booking.seats');
Route::get('/booking/passenger',    [BookingProcessController::class,'passengerDetails'])->name('booking.passenger');
Route::post('/booking/confirm',     [BookingProcessController::class,'confirm'])->name('booking.confirm');
Route::get('/booking/confirmation', [BookingProcessController::class,'confirmation'])->name('booking.confirmation');

Route::get('/checkin',              [CheckInController::class,'index'])->name('checkin.index');
Route::get('/checkin/lookup',       [CheckInController::class,'lookup'])->name('checkin.lookup');
Route::post('/checkin/confirm',     [CheckInController::class,'confirm'])->name('checkin.confirm');
Route::get('/checkin/boarding-pass',[CheckInController::class,'boardingPass'])->name('checkin.boarding');

Route::middleware('auth')->group(function () {
    Route::get('/my-trips',        [ProfileDashboardController::class,'index'])->name('profile.dashboard');
    Route::post('/my-trips/cancel',[ProfileDashboardController::class,'cancel'])->name('profile.cancel');
});

require __DIR__.'/auth.php';

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/',                    [AdminController::class,'index'])->name('index');
    Route::get('/flights/create',      [AdminController::class,'createFlight'])->name('flights.create');
    Route::post('/flights',            [AdminController::class,'storeFlight'])->name('flights.store');
    Route::get('/flights/{flight}/edit',[AdminController::class,'editFlight'])->name('flights.edit');
    Route::put('/flights/{flight}',    [AdminController::class,'updateFlight'])->name('flights.update');
    Route::delete('/flights/{flight}', [AdminController::class,'deleteFlight'])->name('flights.delete');
});

Route::get('/reports/generate', [ReportController::class,'generate'])->name('reports.generate');

Route::get('/admin/passengers', [AdminController::class,'passengers'])->name('admin.passengers');

Route::get('/dsa', [ReroutingController::class, 'index'])->name('dsa.index');

Route::get('/graph-comparison', [GraphComparisonController::class, 'index'])->name('graph.comparison');

Route::get('/routes/{origin}/{dest}', [RouteController::class, 'show'])->name('routes.show');
Route::get('/api/flights/nearby', [App\Http\Controllers\FlightTrackingController::class, 'nearby']);

// Live Flights — real-time uchayotgan reyslar
Route::get('/live', [App\Http\Controllers\LiveFlightController::class, 'index'])->name('live.index');
Route::get('/api/live/feed', [App\Http\Controllers\LiveFlightController::class, 'feed']);
