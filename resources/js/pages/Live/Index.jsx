import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

export default function LiveIndex() {
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);

    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const layerRef = useRef(null);
    const LRef = useRef(null);

    const fetchFeed = async () => {
        try {
            const res = await fetch('/api/live/feed?lat=41.26&lon=69.28&dist=900');
            const data = await res.json();
            // faqat route topilganlar (origin->dest aniq)
            const withRoute = (data.flights || []).filter(f => f.has_route);
            setFlights(withRoute);
            setLastUpdated(new Date().toLocaleTimeString());
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    // Xarita init
    useEffect(() => {
        if (mapInstance.current || !mapRef.current) return;
        Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]).then(([Lmod]) => {
            const L = Lmod.default || Lmod;
            LRef.current = L;
            const map = L.map(mapRef.current, { zoomControl: true }).setView([41.26, 69.28], 4);
            mapInstance.current = map;
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; OpenStreetMap &copy; CartoDB', maxZoom: 18,
            }).addTo(map);
            layerRef.current = L.layerGroup().addTo(map);
            fetchFeed();
        });
    }, []);

    // Tanlangan reysni xaritada chizish
    useEffect(() => {
        const L = LRef.current;
        if (!L || !layerRef.current || !mapInstance.current) return;
        layerRef.current.clearLayers();
        if (!selected) return;

        const f = selected;
        // origin -> hozirgi joy (bosib o'tilgan, to'liq chiziq)
        L.polyline([[f.origin_lat, f.origin_lon], [f.lat, f.lon]], {
            color: '#4fc3f7', weight: 3, opacity: 0.9,
        }).addTo(layerRef.current);
        // hozirgi joy -> dest (qolgan yo'l, punktir)
        L.polyline([[f.lat, f.lon], [f.dest_lat, f.dest_lon]], {
            color: '#64748b', weight: 2, opacity: 0.6, dashArray: '8 8',
        }).addTo(layerRef.current);

        // origin marker
        L.circleMarker([f.origin_lat, f.origin_lon], {
            radius: 8, fillColor: '#4fc3f7', color: '#fff', weight: 2, fillOpacity: 1,
        }).addTo(layerRef.current).bindPopup(`<b>${f.origin_code}</b><br>${f.origin_city}`);
        // dest marker
        L.circleMarker([f.dest_lat, f.dest_lon], {
            radius: 8, fillColor: '#ff7043', color: '#fff', weight: 2, fillOpacity: 1,
        }).addTo(layerRef.current).bindPopup(`<b>${f.dest_code}</b><br>${f.dest_city}`);

        // samolyot — hozirgi joyi
        const icon = L.divIcon({
            html: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
                        style="transform:rotate(${f.heading}deg);filter:drop-shadow(0 2px 4px rgba(0,0,0,0.7))">
                    <path fill="#fff" stroke="#4fc3f7" stroke-width="0.5" d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2A1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1l3.5 1v-1.5L13 19v-5.5z"/>
                   </svg>`,
            className: '', iconSize: [32, 32], iconAnchor: [16, 16],
        });
        L.marker([f.lat, f.lon], { icon, zIndexOffset: 1000 })
            .addTo(layerRef.current)
            .bindPopup(`<b>✈ ${f.flight}</b><br>${f.type}<br>↑ ${f.altitude.toLocaleString()} ft<br>⚡ ${f.speed} kts`);

        mapInstance.current.fitBounds(
            [[f.origin_lat, f.origin_lon], [f.dest_lat, f.dest_lon]],
            { padding: [60, 60] }
        );
    }, [selected]);

    // tanlangan reys ma'lumotini yangilab turish
    useEffect(() => {
        const interval = setInterval(async () => {
            await fetchFeed();
        }, 20000);
        return () => clearInterval(interval);
    }, []);

    // flights yangilanganda tanlangan reysni ham yangilash
    useEffect(() => {
        if (selected) {
            const fresh = flights.find(f => f.hex === selected.hex);
            if (fresh) setSelected(fresh);
        }
    }, [flights]);

    return (
        <div style={{ fontFamily: 'sans-serif' }}>
            <div style={{ background: '#0f172a', color: '#fff', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>🛫 Live Flights</h1>
                    <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>Real-time uchayotgan reyslar — bosib xaritada ko'ring</p>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {lastUpdated && <div style={{ fontSize: '12px', color: '#475569' }}>Last updated<br />{lastUpdated}</div>}
                    <button onClick={fetchFeed} style={{ background: '#1e3a5f', border: 'none', color: '#4fc3f7', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>↻ Refresh</button>
                </div>
            </div>

            <div style={{ display: 'flex', height: '600px' }}>
                {/* Ro'yxat */}
                <div style={{ width: '340px', background: '#0f172a', color: '#fff', overflowY: 'auto', borderRight: '1px solid #1e293b' }}>
                    <div style={{ padding: '14px 18px', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, background: '#0f172a' }}>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>FLYING NOW</div>
                        <div style={{ fontSize: '20px', fontWeight: 700, color: '#4fc3f7' }}>
                            ✈ {flights.length} flights
                            {loading && <span style={{ fontSize: '11px', color: '#64748b', marginLeft: '8px' }}>loading…</span>}
                        </div>
                    </div>
                    {flights.length === 0 ? (
                        <div style={{ padding: '24px 18px', color: '#475569', fontSize: '13px', textAlign: 'center' }}>
                            {loading ? 'Yuklanmoqda…' : 'Hozir route ma\'lumotli reys topilmadi. Refresh bosing.'}
                        </div>
                    ) : flights.map(f => (
                        <div key={f.hex} onClick={() => setSelected(f)}
                            style={{
                                padding: '12px 18px', borderBottom: '1px solid #1e293b', cursor: 'pointer',
                                background: selected?.hex === f.hex ? '#1e293b' : 'transparent',
                                borderLeft: selected?.hex === f.hex ? '3px solid #4fc3f7' : '3px solid transparent',
                            }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <b style={{ fontSize: '14px', color: '#4fc3f7' }}>✈ {f.flight}</b>
                                <span style={{ fontSize: '11px', color: '#64748b', background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>{f.type}</span>
                            </div>
                            <div style={{ marginTop: '6px', fontSize: '13px', fontWeight: 600 }}>
                                {f.origin_code} <span style={{ color: '#64748b' }}>→</span> {f.dest_code}
                            </div>
                            <div style={{ fontSize: '11px', color: '#94a3b8' }}>{f.origin_city} → {f.dest_city}</div>
                            <div style={{ marginTop: '4px', display: 'flex', gap: '12px', fontSize: '11px', color: '#64748b' }}>
                                <span>↑ {f.altitude.toLocaleString()} ft</span>
                                <span>⚡ {f.speed} kts</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Xarita */}
                <div ref={mapRef} style={{ flex: 1, background: '#1e293b' }} />
            </div>

            {selected && (
                <div style={{ background: '#0f172a', color: '#fff', padding: '16px 24px', display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div><div style={{ fontSize: '12px', color: '#64748b' }}>FLIGHT</div><div style={{ fontSize: '16px', fontWeight: 700, color: '#4fc3f7' }}>{selected.flight}</div></div>
                    <div><div style={{ fontSize: '12px', color: '#64748b' }}>ROUTE</div><div style={{ fontSize: '16px', fontWeight: 600 }}>{selected.origin_code} → {selected.dest_code}</div></div>
                    <div><div style={{ fontSize: '12px', color: '#64748b' }}>ALTITUDE</div><div style={{ fontSize: '16px', fontWeight: 600 }}>{selected.altitude.toLocaleString()} ft</div></div>
                    <div><div style={{ fontSize: '12px', color: '#64748b' }}>SPEED</div><div style={{ fontSize: '16px', fontWeight: 600 }}>{selected.speed} kts</div></div>
                    <div><div style={{ fontSize: '12px', color: '#64748b' }}>HEADING</div><div style={{ fontSize: '16px', fontWeight: 600 }}>{selected.heading}°</div></div>
                </div>
            )}
        </div>
    );
}
