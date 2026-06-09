import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

export default function RouteShow({ route }) {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const aircraftLayerRef = useRef(null);
    const trailsRef = useRef({});        // hex -> [[lat,lon], ...]
    const [aircraft, setAircraft] = useState([]);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [loading, setLoading] = useState(false);

    // ---- Geo helperlar ----
    const toRad = (d) => d * Math.PI / 180;
    const toDeg = (r) => r * 180 / Math.PI;

    // Ikki nuqta orasidagi masofa (km) — Haversine
    const haversine = (lat1, lon1, lat2, lon2) => {
        const R = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };

    // A nuqtadan B nuqtaga yo'nalish (bearing, 0-360)
    const bearing = (lat1, lon1, lat2, lon2) => {
        const dLon = toRad(lon2 - lon1);
        const y = Math.sin(dLon) * Math.cos(toRad(lat2));
        const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
            Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
        return (toDeg(Math.atan2(y, x)) + 360) % 360;
    };

    // Nuqtadan marshrut chizig'igacha bo'lgan masofa (km) — cross-track
    const crossTrackDist = (pLat, pLon, aLat, aLon, bLat, bLon) => {
        const R = 6371;
        const d13 = haversine(aLat, aLon, pLat, pLon) / R; // angular dist
        const brng13 = toRad(bearing(aLat, aLon, pLat, pLon));
        const brng12 = toRad(bearing(aLat, aLon, bLat, bLon));
        const dXt = Math.asin(Math.sin(d13) * Math.sin(brng13 - brng12)) * R;
        return Math.abs(dXt);
    };

    // Ikki burchak orasidagi farq (0-180)
    const angleDiff = (a, b) => {
        let d = Math.abs(a - b) % 360;
        return d > 180 ? 360 - d : d;
    };

    // ---- Qat'iy filtr: marshrut yo'nalishidagi samolyotlar ----
    const filterRouteAircraft = (list) => {
        if (!route?.origin_lat || !route?.dest_lat) return [];
        const routeBearing = bearing(route.origin_lat, route.origin_lng, route.dest_lat, route.dest_lng);
        const reverseBearing = (routeBearing + 180) % 360;

        return list.filter((ac) => {
            // 1) Marshrut chizig'iga 120km dan yaqin bo'lsin
            const dist = crossTrackDist(
                ac.lat, ac.lon,
                route.origin_lat, route.origin_lng,
                route.dest_lat, route.dest_lng
            );
            if (dist > 120) return false;

            // 2) Heading marshrut yo'nalishiga (yoki teskari) ±40° mos bo'lsin
            const fwd = angleDiff(ac.heading, routeBearing);
            const rev = angleDiff(ac.heading, reverseBearing);
            return Math.min(fwd, rev) <= 40;
        });
    };

    const fetchAircraft = async () => {
        if (!route?.origin_lat || !route?.origin_lng) return;
        setLoading(true);
        try {
            const midLat = (route.origin_lat + route.dest_lat) / 2;
            const midLon = (route.origin_lng + route.dest_lng) / 2;
            const routeKm = haversine(route.origin_lat, route.origin_lng, route.dest_lat, route.dest_lng);
            const dist = Math.min(Math.round(routeKm / 2) + 250, 2500);

            const res = await fetch(`/api/flights/nearby?lat=${midLat}&lon=${midLon}&dist=${dist}`);
            const data = await res.json();
            const filtered = filterRouteAircraft(data.aircraft || []);
            setAircraft(filtered);
            setLastUpdated(new Date().toLocaleTimeString());
        } catch (e) {
            console.error('Flight fetch error:', e);
        } finally {
            setLoading(false);
        }
    };

    // ---- Xarita init ----
    useEffect(() => {
        if (mapInstance.current || !mapRef.current) return;

        Promise.all([
            import('leaflet'),
            import('leaflet/dist/leaflet.css'),
        ]).then(([Lmod]) => {
            const L = Lmod.default || Lmod;

            delete L.Icon.Default.prototype._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
                iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
            });

            const centerLat = (route.origin_lat + route.dest_lat) / 2;
            const centerLon = (route.origin_lng + route.dest_lng) / 2;

            const map = L.map(mapRef.current, { zoomControl: true }).setView([centerLat, centerLon], 4);
            mapInstance.current = map;

            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; OpenStreetMap &copy; CartoDB',
                maxZoom: 18,
            }).addTo(map);

            const polyline = L.polyline(
                [[route.origin_lat, route.origin_lng], [route.dest_lat, route.dest_lng]],
                { color: '#4fc3f7', weight: 2, dashArray: '8 6', opacity: 0.7 }
            ).addTo(map);

            L.circleMarker([route.origin_lat, route.origin_lng], {
                radius: 9, fillColor: '#4fc3f7', color: '#fff', weight: 2, fillOpacity: 1
            }).addTo(map).bindPopup(`<b>${route.origin}</b><br>${route.origin_city}, ${route.origin_country}`);

            L.circleMarker([route.dest_lat, route.dest_lng], {
                radius: 9, fillColor: '#ff7043', color: '#fff', weight: 2, fillOpacity: 1
            }).addTo(map).bindPopup(`<b>${route.dest}</b><br>${route.dest_city}, ${route.dest_country}`);

            map.fitBounds(polyline.getBounds(), { padding: [60, 60] });

            aircraftLayerRef.current = L.layerGroup().addTo(map);

            // Marker + trail yangilash funksiyasi
            window._updateAircraftMarkers = (acList) => {
                if (!aircraftLayerRef.current) return;
                aircraftLayerRef.current.clearLayers();

                const activeHexes = new Set(acList.map(a => a.hex));
                // Endi ko'rinmaydigan samolyotlar izini tozalash
                Object.keys(trailsRef.current).forEach(hex => {
                    if (!activeHexes.has(hex)) delete trailsRef.current[hex];
                });

                acList.forEach((ac) => {
                    // Trailga yangi nuqta qo'shish
                    if (!trailsRef.current[ac.hex]) trailsRef.current[ac.hex] = [];
                    const trail = trailsRef.current[ac.hex];
                    const last = trail[trail.length - 1];
                    if (!last || last[0] !== ac.lat || last[1] !== ac.lon) {
                        trail.push([ac.lat, ac.lon]);
                        if (trail.length > 20) trail.shift(); // oxirgi 20 nuqta
                    }

                    // Iz chizig'i
                    if (trail.length > 1) {
                        L.polyline(trail, {
                            color: '#4fc3f7', weight: 2, opacity: 0.5
                        }).addTo(aircraftLayerRef.current);
                    }

                    // Samolyot ikonkasi
                    const icon = L.divIcon({
                        html: `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"
                                    style="transform:rotate(${ac.heading}deg);filter:drop-shadow(0 1px 3px rgba(0,0,0,0.6))">
                                <path fill="#4fc3f7" d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2A1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1l3.5 1v-1.5L13 19v-5.5z"/>
                               </svg>`,
                        className: '',
                        iconSize: [26, 26],
                        iconAnchor: [13, 13],
                    });
                    L.marker([ac.lat, ac.lon], { icon })
                        .addTo(aircraftLayerRef.current)
                        .bindPopup(`
                            <div style="min-width:160px;font-family:sans-serif">
                                <b style="font-size:14px">✈ ${ac.flight || ac.hex}</b><br>
                                <span style="color:#888">Type: ${ac.type}</span><br>
                                Altitude: <b>${ac.altitude.toLocaleString()} ft</b><br>
                                Speed: <b>${Math.round(ac.speed)} kts</b><br>
                                Heading: <b>${Math.round(ac.heading)}°</b>
                            </div>
                        `);
                });
            };

            fetchAircraft();
        });
    }, []);

    useEffect(() => {
        if (window._updateAircraftMarkers) window._updateAircraftMarkers(aircraft);
    }, [aircraft]);

    useEffect(() => {
        const interval = setInterval(fetchAircraft, 15000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ fontFamily: 'sans-serif' }}>
            {/* Header */}
            <div style={{ background: '#0f172a', color: '#fff', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button onClick={() => router.visit('/routes')}
                    style={{ background: 'none', border: '1px solid #334155', color: '#94a3b8', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer' }}>
                    ← Back
                </button>
                <div>
                    <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>
                        {route?.origin} → {route?.dest}
                    </h1>
                    <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>
                        {route?.origin_city} → {route?.dest_city}
                    </p>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>BASE FARE</div>
                    <div style={{ fontSize: '22px', fontWeight: 700, color: '#4ade80' }}>${route?.fare}</div>
                </div>
            </div>

            {/* Map + Aircraft list */}
            <div style={{ display: 'flex', height: '520px' }}>
                {/* Map */}
                <div ref={mapRef} style={{ flex: 1, background: '#1e293b' }} />

                {/* Aircraft list panel */}
                <div style={{ width: '300px', background: '#0f172a', color: '#fff', overflowY: 'auto', borderLeft: '1px solid #1e293b' }}>
                    <div style={{ padding: '14px 18px', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, background: '#0f172a' }}>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>ON THIS ROUTE NOW</div>
                        <div style={{ fontSize: '20px', fontWeight: 700, color: '#4fc3f7' }}>
                            ✈ {aircraft.length} aircraft
                            {loading && <span style={{ fontSize: '11px', color: '#64748b', marginLeft: '8px' }}>updating…</span>}
                        </div>
                    </div>

                    {aircraft.length === 0 ? (
                        <div style={{ padding: '24px 18px', color: '#475569', fontSize: '13px', textAlign: 'center' }}>
                            Hozir bu yo'nalishda<br />uchayotgan samolyot yo'q.<br />
                            <span style={{ fontSize: '11px' }}>(15 soniyada yangilanadi)</span>
                        </div>
                    ) : (
                        aircraft.map((ac) => (
                            <div key={ac.hex} style={{ padding: '12px 18px', borderBottom: '1px solid #1e293b' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <b style={{ fontSize: '14px', color: '#4fc3f7' }}>✈ {ac.flight || ac.hex}</b>
                                    <span style={{ fontSize: '11px', color: '#64748b', background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>{ac.type}</span>
                                </div>
                                <div style={{ marginTop: '6px', display: 'flex', gap: '12px', fontSize: '12px', color: '#94a3b8' }}>
                                    <span>↑ {ac.altitude.toLocaleString()} ft</span>
                                    <span>⚡ {Math.round(ac.speed)} kts</span>
                                    <span>↗ {Math.round(ac.heading)}°</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Info panel */}
            <div style={{ background: '#0f172a', color: '#fff', padding: '16px 24px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div>
                    <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>DISTANCE</div>
                    <div style={{ fontSize: '16px', fontWeight: 600 }}>
                        {route?.distance_km ? `${Number(route.distance_km).toLocaleString()} km` : '—'}
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>DURATION</div>
                    <div style={{ fontSize: '16px', fontWeight: 600 }}>{route?.duration || '—'}</div>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {lastUpdated && (
                        <div style={{ fontSize: '12px', color: '#475569' }}>
                            Last updated<br />{lastUpdated}
                        </div>
                    )}
                    <button onClick={fetchAircraft}
                        style={{ background: '#1e3a5f', border: 'none', color: '#4fc3f7', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
                        ↻ Refresh
                    </button>
                </div>
            </div>
        </div>
    );
}
