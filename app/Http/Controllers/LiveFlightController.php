<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use App\Models\Airport;
use Inertia\Inertia;

class LiveFlightController extends Controller
{
    // Sahifa — hozir uchayotgan reyslar ro'yxati
    public function index()
    {
        return Inertia::render('Live/Index');
    }

    // API — atrofdagi samolyotlar + ularning route (origin->dest)
    public function feed(Request $request)
    {
        $lat  = $request->get('lat', 41.26);
        $lon  = $request->get('lon', 69.28);
        $dist = $request->get('dist', 600);

        $resp = Http::timeout(10)->get("https://api.adsb.lol/v2/lat/{$lat}/lon/{$lon}/dist/{$dist}");
        if ($resp->failed()) {
            return response()->json(['flights' => [], 'total' => 0]);
        }

        $flights = collect($resp->json()['ac'] ?? [])
            ->filter(fn($ac) => isset($ac['lat'], $ac['lon']) && !empty(trim($ac['flight'] ?? '')))
            ->take(40)
            ->map(function ($ac) {
                $callsign = trim($ac['flight']);
                $route = $this->lookupRoute($callsign);

                $base = [
                    'hex'      => $ac['hex'],
                    'flight'   => $callsign,
                    'type'     => $ac['t'] ?? '—',
                    'lat'      => $ac['lat'],
                    'lon'      => $ac['lon'],
                    'altitude' => $ac['alt_baro'] ?? 0,
                    'speed'    => round($ac['gs'] ?? 0),
                    'heading'  => round($ac['true_heading'] ?? $ac['track'] ?? 0),
                    'has_route' => false,
                ];

                if ($route) {
                    $base = array_merge($base, $route, ['has_route' => true]);
                }
                return $base;
            })
            ->values();

        // Faqat route topilganlarni oldinga, lekin hammasini qaytaramiz
        $sorted = $flights->sortByDesc('has_route')->values();

        return response()->json([
            'flights' => $sorted,
            'total'   => $sorted->count(),
            'with_route' => $sorted->where('has_route', true)->count(),
            'updated' => now()->toISOString(),
        ]);
    }

    // Callsign -> origin/dest (ICAO) -> koordinata (1 soat cache)
    private function lookupRoute(string $callsign): ?array
    {
        return Cache::remember("route:{$callsign}", 3600, function () use ($callsign) {
            try {
                $r = Http::timeout(5)->get("https://hexdb.io/callsign-route", ['callsign' => $callsign]);
                $body = trim($r->body());
                if ($body === '' || $body === 'n/a' || !str_contains($body, '-')) {
                    return null;
                }
                [$oIcao, $dIcao] = array_pad(explode('-', $body, 2), 2, null);
                $origin = Airport::where('icao', $oIcao)->first(['code','icao','city','country','latitude','longitude']);
                $dest   = Airport::where('icao', $dIcao)->first(['code','icao','city','country','latitude','longitude']);
                if (!$origin || !$dest) return null;

                return [
                    'origin_code' => $origin->code,
                    'origin_city' => $origin->city,
                    'origin_lat'  => (float)$origin->latitude,
                    'origin_lon'  => (float)$origin->longitude,
                    'dest_code'   => $dest->code,
                    'dest_city'   => $dest->city,
                    'dest_lat'    => (float)$dest->latitude,
                    'dest_lon'    => (float)$dest->longitude,
                ];
            } catch (\Throwable $e) {
                return null;
            }
        });
    }
}
