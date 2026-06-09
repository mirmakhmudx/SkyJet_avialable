<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class FlightTrackingController extends Controller
{
    public function nearby(Request $request)
    {
        $lat  = $request->get('lat', 41.26);
        $lon  = $request->get('lon', 69.28);
        $dist = $request->get('dist', 500);

        $response = Http::timeout(10)
            ->get("https://api.adsb.lol/v2/lat/{$lat}/lon/{$lon}/dist/{$dist}");

        if ($response->failed()) {
            return response()->json(['aircraft' => [], 'error' => 'API unavailable'], 200);
        }

        $data = $response->json();

        $aircraft = collect($data['ac'] ?? [])
            ->filter(fn($ac) => isset($ac['lat'], $ac['lon']))
            ->map(fn($ac) => [
                'hex'      => $ac['hex'],
                'flight'   => trim($ac['flight'] ?? ''),
                'type'     => $ac['t'] ?? 'Unknown',
                'lat'      => $ac['lat'],
                'lon'      => $ac['lon'],
                'altitude' => $ac['alt_baro'] ?? 0,
                'speed'    => $ac['gs'] ?? 0,
                'heading'  => $ac['true_heading'] ?? $ac['track'] ?? 0,
                'category' => $ac['category'] ?? '',
            ])
            ->values();

        return response()->json([
            'aircraft' => $aircraft,
            'total'    => $aircraft->count(),
            'updated'  => now()->toISOString(),
        ]);
    }
}
