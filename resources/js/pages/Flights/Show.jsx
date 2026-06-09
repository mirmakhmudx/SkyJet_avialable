import { router } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

const STATUS_COLORS = {
  scheduled: '#2563eb', boarding: '#7c3aed', departed: '#f59e0b',
  arrived: '#059669', delayed: '#ef4444', cancelled: '#6b7280',
};

export default function FlightShow({ flight }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (mapInstance.current) return;
    if (!flight.origin_lat || !flight.dest_lat) return;

    // Load Leaflet dynamically
    Promise.all([
      import('leaflet'),
      import('leaflet/dist/leaflet.css'),
    ]).then(([L]) => {
      L = L.default || L;

      // Fix default marker icons
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      });

      const midLat = (flight.origin_lat + flight.dest_lat) / 2;
      const midLng = (flight.origin_lng + flight.dest_lng) / 2;

      const map = L.map(mapRef.current, { zoomControl: true, scrollWheelZoom: true });
      mapInstance.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      // Custom icons
      const makeIcon = (code, color) => L.divIcon({
        html: `<div style="background:${color};color:white;padding:4px 8px;border-radius:8px;font-weight:800;font-size:13px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.3);border:2px solid white">${code}</div>`,
        className: '',
        iconAnchor: [20, 10],
      });

      // Markers
      const originMarker = L.marker([flight.origin_lat, flight.origin_lng], {
        icon: makeIcon(flight.origin, '#2563eb'),
      }).addTo(map);

      originMarker.bindPopup(`
        <div style="font-family:sans-serif;min-width:160px">
          <div style="font-size:18px;font-weight:800;color:#2563eb">${flight.origin}</div>
          <div style="font-size:14px;color:#475569">${flight.origin_city}, ${flight.origin_country}</div>
          <div style="margin-top:6px;font-size:13px"><strong>Departure:</strong> ${flight.departure}</div>
          <div style="font-size:13px"><strong>Terminal:</strong> ${flight.terminal} · Gate ${flight.gate}</div>
        </div>
      `).openPopup();

      const destMarker = L.marker([flight.dest_lat, flight.dest_lng], {
        icon: makeIcon(flight.dest, '#dc2626'),
      }).addTo(map);

      destMarker.bindPopup(`
        <div style="font-family:sans-serif;min-width:160px">
          <div style="font-size:18px;font-weight:800;color:#dc2626">${flight.dest}</div>
          <div style="font-size:14px;color:#475569">${flight.dest_city}, ${flight.dest_country}</div>
          <div style="margin-top:6px;font-size:13px"><strong>Arrival:</strong> ${flight.arrival}</div>
          <div style="font-size:13px"><strong>Duration:</strong> ${flight.duration}</div>
        </div>
      `);

      // Great circle route line (curved)
      const points = [];
      const steps = 50;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const lat = flight.origin_lat + (flight.dest_lat - flight.origin_lat) * t;
        const lng = flight.origin_lng + (flight.dest_lng - flight.origin_lng) * t;
        // Add slight curve
        const curve = Math.sin(Math.PI * t) * 3;
        points.push([lat + curve * 0.3, lng]);
      }

      L.polyline(points, {
        color: '#2563eb',
        weight: 2.5,
        opacity: 0.8,
        dashArray: '8, 6',
      }).addTo(map);

      // Airplane icon midpoint
      const midPoint = points[Math.floor(steps / 2)];
      L.marker(midPoint, {
        icon: L.divIcon({
          html: `<div style="font-size:22px;transform:rotate(${getAngle(flight)}deg)">✈</div>`,
          className: '',
          iconAnchor: [12, 12],
        }),
        zIndexOffset: 1000,
      }).addTo(map);

      // Fit map to bounds
      const bounds = L.latLngBounds(
        [flight.origin_lat, flight.origin_lng],
        [flight.dest_lat, flight.dest_lng]
      );
      map.fitBounds(bounds, { padding: [60, 60] });
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  function getAngle(f) {
    const dLng = f.dest_lng - f.origin_lng;
    const dLat = f.dest_lat - f.origin_lat;
    return Math.atan2(dLng, dLat) * (180 / Math.PI);
  }

  return (
    <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>

      {/* Back button + header */}
      <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
        <button onClick={() => router.get('/flights')}
          style={{width:'36px', height:'36px', borderRadius:'8px', border:'1px solid #e2e8f0', background:'white', cursor:'pointer', fontSize:'18px', display:'flex', alignItems:'center', justifyContent:'center', color:'#64748b'}}>
          ←
        </button>
        <div>
          <h1 style={{fontSize:'1.25rem', fontWeight:'800', color:'#1e293b'}}>
            Flight {flight.number} — {flight.origin} → {flight.dest}
          </h1>
          <p style={{fontSize:'0.8rem', color:'#64748b', marginTop:'2px'}}>
            {flight.origin_city} → {flight.dest_city} · {flight.duration} · {flight.distance} km
          </p>
        </div>
        <div style={{marginLeft:'auto'}}>
          <span style={{
            background: STATUS_COLORS[flight.status] + '20',
            color: STATUS_COLORS[flight.status],
            padding:'6px 16px', borderRadius:'9999px',
            fontSize:'0.875rem', fontWeight:'700',
            border:`1px solid ${STATUS_COLORS[flight.status]}40`,
          }}>
            {flight.status.charAt(0).toUpperCase() + flight.status.slice(1)}
            {flight.delay > 0 && ` (+${flight.delay}min)`}
          </span>
        </div>
      </div>

      {/* MAP */}
      <div style={{borderRadius:'1rem', overflow:'hidden', border:'1px solid #e2e8f0', position:'relative'}}>
        <div ref={mapRef} style={{height:'420px', width:'100%'}} />
        {/* Route overlay */}
        <div style={{
          position:'absolute', bottom:'12px', left:'12px', zIndex:1000,
          background:'white', borderRadius:'0.75rem', padding:'10px 16px',
          boxShadow:'0 4px 20px rgba(0,0,0,0.15)',
          display:'flex', alignItems:'center', gap:'12px', fontSize:'0.8rem',
        }}>
          <span style={{fontWeight:'800', color:'#2563eb'}}>{flight.origin}</span>
          <span style={{color:'#94a3b8'}}>✈ - - - - ✈</span>
          <span style={{fontWeight:'800', color:'#dc2626'}}>{flight.dest}</span>
          <span style={{color:'#64748b', marginLeft:'4px'}}>{flight.duration}</span>
        </div>
      </div>

      {/* Info cards */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem'}}>
        {[
          {label:'Departure',    value:flight.departure,       sub:`Terminal ${flight.terminal} · Gate ${flight.gate}`, color:'#2563eb'},
          {label:'Arrival',      value:flight.arrival,         sub:`${flight.dest_city}`, color:'#dc2626'},
          {label:'Aircraft',     value:flight.aircraft,        sub:`${flight.aircraft_reg} · ${flight.total_seats} seats`, color:'#7c3aed'},
          {label:'Load factor',  value:flight.load_factor+'%', sub:`${flight.bookings_count} / ${flight.total_seats} booked`, color:'#059669'},
        ].map(c=>(
          <div key={c.label} style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
            <div style={{fontSize:'0.75rem', color:'#64748b', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:'6px'}}>{c.label}</div>
            <div style={{fontSize:'1.1rem', fontWeight:'800', color:c.color}}>{c.value}</div>
            <div style={{fontSize:'0.75rem', color:'#94a3b8', marginTop:'4px'}}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Prices */}
      <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
        <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>Fare classes</h3>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1rem'}}>
          {[
            {cls:'Economy',  price:flight.economy_price,  color:'#2563eb', bg:'#eff6ff'},
            {cls:'Business', price:flight.business_price, color:'#7c3aed', bg:'#f5f3ff'},
            {cls:'First',    price:flight.first_price,    color:'#d97706', bg:'#fefce8'},
          ].map(f=>(
            <div key={f.cls} style={{background:f.bg, borderRadius:'0.75rem', padding:'1rem', textAlign:'center'}}>
              <div style={{fontSize:'0.75rem', color:'#64748b', fontWeight:'600', marginBottom:'4px'}}>{f.cls}</div>
              <div style={{fontSize:'1.5rem', fontWeight:'900', color:f.color}}>${f.price}</div>
              <button
                onClick={() => router.get(`/search`)}
                style={{marginTop:'8px', padding:'4px 16px', background:f.color, color:'white', border:'none', borderRadius:'6px', cursor:'pointer', fontSize:'0.75rem', fontWeight:'700'}}>
                Book
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
