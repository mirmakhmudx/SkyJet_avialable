import { router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function RoutesIndex({ routes, shortest_paths, mst_cost }) {
  const [live, setLive] = useState([]);
  const [liveLoading, setLiveLoading] = useState(true);
  const [liveUpdated, setLiveUpdated] = useState(null);

  const openRoute = (r) => {
    router.get(`/routes/${r.origin}/${r.dest}`);
  };

  const openLive = (f) => {
    router.get(`/routes/${f.origin_code}/${f.dest_code}`);
  };

  const fetchLive = async () => {
    try {
      const res = await fetch('/api/live/feed?lat=41.26&lon=69.28&dist=900');
      const data = await res.json();
      setLive((data.flights || []).filter(f => f.has_route));
      setLiveUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      console.error(e);
    } finally {
      setLiveLoading(false);
    }
  };

  useEffect(() => {
    fetchLive();
    const id = setInterval(fetchLive, 20000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
      {/* Header */}
      <div style={{background:'linear-gradient(135deg,#0f172a,#1e3a5f)',borderRadius:'1rem',padding:'1.5rem',color:'white'}}>
        <h2 style={{fontSize:'1.25rem',fontWeight:'800',marginBottom:'6px'}}>✈ Routes — Adjacency List + Dijkstra's Algorithm</h2>
        <p style={{color:'#94a3b8',fontSize:'0.875rem'}}>
          Click any route to view it on the map · MST cost: <strong style={{color:'#34d399'}}>${mst_cost?.toLocaleString()}</strong>
        </p>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1rem'}}>
        {[
          {label:'Active routes',  value:routes?.length,          color:'#2563eb',bg:'#eff6ff'},
          {label:'Airports',       value:10,                      color:'#7c3aed',bg:'#f5f3ff'},
          {label:'Algorithm',      value:'Dijkstra',              color:'#059669',bg:'#f0fdf4'},
          {label:'MST cost',       value:`$${mst_cost?.toLocaleString()}`, color:'#d97706',bg:'#fefce8'},
        ].map(s=>(
          <div key={s.label} style={{background:s.bg,borderRadius:'1rem',border:`1px solid ${s.color}22`,padding:'1.25rem'}}>
            <div style={{fontSize:'0.75rem',color:'#64748b',fontWeight:'600',textTransform:'uppercase',letterSpacing:'0.04em',marginBottom:'6px'}}>{s.label}</div>
            <div style={{fontSize:'1.5rem',fontWeight:'900',color:s.color}}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* 🛫 LIVE FLIGHTS — real-time */}
      <div style={{background:'white',borderRadius:'1rem',border:'1px solid #e2e8f0',overflow:'hidden'}}>
        <div style={{padding:'0.875rem 1.25rem',background:'linear-gradient(135deg,#fef2f2,#fff7ed)',borderBottom:'1px solid #fecaca',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div>
            <h3 style={{fontSize:'0.875rem',fontWeight:'700',color:'#1e293b'}}>
              🛫 Live Flights — hozir uchayotgan reyslar
              <span style={{marginLeft:'8px',display:'inline-block',width:'8px',height:'8px',borderRadius:'50%',background:'#ef4444',animation:'pulse 1.5s infinite'}}></span>
            </h3>
            <p style={{fontSize:'0.75rem',color:'#64748b',marginTop:'2px'}}>
              {liveLoading ? 'Yuklanmoqda…' : `${live.length} ta reys · click qilib xaritada ko'ring`}
              {liveUpdated && ` · ${liveUpdated}`}
            </p>
          </div>
          <button onClick={fetchLive}
            style={{background:'#fff',border:'1px solid #fecaca',color:'#dc2626',padding:'6px 12px',borderRadius:'6px',cursor:'pointer',fontSize:'0.78rem',fontWeight:'600'}}>
            ↻ Refresh
          </button>
        </div>
        <div style={{maxHeight:'320px',overflowY:'auto'}}>
          {live.length === 0 ? (
            <div style={{padding:'1.5rem',textAlign:'center',color:'#94a3b8',fontSize:'0.85rem'}}>
              {liveLoading ? 'Yuklanmoqda…' : 'Hozir route ma\'lumotli reys topilmadi. Refresh bosing.'}
            </div>
          ) : live.map((f)=>(
            <div key={f.hex} onClick={()=>openLive(f)}
              style={{padding:'0.875rem 1.25rem',borderBottom:'1px solid #f1f5f9',cursor:'pointer',transition:'all 0.15s'}}
              onMouseEnter={e=>e.currentTarget.style.background='#fef2f2'}
              onMouseLeave={e=>e.currentTarget.style.background='white'}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                  <span style={{background:'#fff7ed',color:'#ea580c',padding:'3px 8px',borderRadius:'6px',fontWeight:'800',fontSize:'12px'}}>✈ {f.flight}</span>
                  <span style={{background:'#eff6ff',color:'#2563eb',padding:'3px 8px',borderRadius:'6px',fontWeight:'800',fontSize:'13px'}}>{f.origin_code}</span>
                  <span style={{color:'#94a3b8',fontSize:'16px'}}>→</span>
                  <span style={{background:'#fef2f2',color:'#dc2626',padding:'3px 8px',borderRadius:'6px',fontWeight:'800',fontSize:'13px'}}>{f.dest_code}</span>
                  <span style={{fontSize:'0.8rem',color:'#64748b'}}>{f.origin_city} → {f.dest_city}</span>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
                  <span style={{fontSize:'0.75rem',color:'#94a3b8'}}>↑ {f.altitude.toLocaleString()} ft</span>
                  <span style={{fontSize:'0.75rem',color:'#94a3b8'}}>⚡ {f.speed} kts</span>
                  <span style={{fontSize:'16px'}}>🗺️</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Adjacency List — Routes */}
      <div style={{background:'white',borderRadius:'1rem',border:'1px solid #e2e8f0',overflow:'hidden'}}>
        <div style={{padding:'0.875rem 1.25rem',background:'#f8fafc',borderBottom:'1px solid #e2e8f0'}}>
          <h3 style={{fontSize:'0.875rem',fontWeight:'700',color:'#1e293b'}}>
            📋 Adjacency List — {routes?.length} active routes
          </h3>
          <p style={{fontSize:'0.75rem',color:'#64748b',marginTop:'2px'}}>Click a route to view on map 🗺️</p>
        </div>
        <div>
          {routes?.map((r,i)=>(
            <div key={i} onClick={()=>openRoute(r)}
              style={{padding:'0.875rem 1.25rem',borderBottom:'1px solid #f1f5f9',cursor:'pointer',transition:'all 0.15s'}}
              onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'}
              onMouseLeave={e=>e.currentTarget.style.background='white'}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                  <span style={{background:'#eff6ff',color:'#2563eb',padding:'3px 8px',borderRadius:'6px',fontWeight:'800',fontSize:'13px'}}>{r.origin}</span>
                  <span style={{color:'#94a3b8',fontSize:'16px'}}>→</span>
                  <span style={{background:'#fef2f2',color:'#dc2626',padding:'3px 8px',borderRadius:'6px',fontWeight:'800',fontSize:'13px'}}>{r.dest}</span>
                  <span style={{fontSize:'0.8rem',color:'#64748b'}}>{r.origin_city} → {r.dest_city}</span>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
                  <span style={{fontWeight:'700',color:'#059669',fontSize:'0.875rem'}}>${r.fare}</span>
                  <span style={{fontSize:'0.75rem',color:'#94a3b8'}}>{r.distance_km} km</span>
                  <span style={{fontSize:'16px'}}>🗺️</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dijkstra shortest paths table */}
      <div style={{background:'white',borderRadius:'1rem',border:'1px solid #e2e8f0',overflow:'hidden'}}>
        <div style={{padding:'0.875rem 1.25rem',background:'linear-gradient(135deg,#f0fdf4,#eff6ff)',borderBottom:'1px solid #bbf7d0'}}>
          <h3 style={{fontSize:'0.875rem',fontWeight:'700',color:'#1e293b'}}>
            🔍 Shortest paths — Dijkstra's algorithm
          </h3>
        </div>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:'0.875rem'}}>
          <thead style={{background:'#f8fafc'}}>
            <tr>
              {['From','To','Optimal path','Total fare'].map(h=>(
                <th key={h} style={{textAlign:'left',padding:'0.6rem 1rem',fontSize:'0.7rem',fontWeight:'700',color:'#64748b',textTransform:'uppercase',letterSpacing:'0.05em',borderBottom:'1px solid #e2e8f0'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shortest_paths?.length > 0 ? shortest_paths.map((p,i)=>(
              <tr key={i} style={{borderBottom:'1px solid #f1f5f9',background:i%2===0?'white':'#fafafa'}}>
                <td style={{padding:'0.6rem 1rem',fontWeight:'700',color:'#2563eb'}}>{p.from}</td>
                <td style={{padding:'0.6rem 1rem',fontWeight:'700',color:'#dc2626'}}>{p.to}</td>
                <td style={{padding:'0.6rem 1rem',fontFamily:'monospace',fontSize:'0.8rem',color:'#1e293b'}}>{p.path}</td>
                <td style={{padding:'0.6rem 1rem',fontWeight:'700',color:'#059669'}}>${p.fare}</td>
              </tr>
            )) : (
              <tr><td colSpan={4} style={{padding:'1rem',textAlign:'center',color:'#94a3b8'}}>No paths found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
