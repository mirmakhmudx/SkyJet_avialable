import { router } from '@inertiajs/react';
import StatusBadge from '../../components/StatusBadge';

export default function SearchResults({ outbound, return: returnFlights, search, airports }) {
  const selectFlight = (flight) => {
    router.get('/booking/seats', {
      flight_id: flight.id,
      passengers: search.passengers,
      class: search.class,
      trip_type: search.trip_type,
      return_date: search.return_date,
    });
  };

  const FlightCard = ({ flight }) => (
    <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem', marginBottom:'0.75rem', display:'flex', alignItems:'center', gap:'1.5rem', boxShadow:'0 1px 4px rgba(0,0,0,0.05)', transition:'all 0.2s'}}
      onMouseEnter={e => { e.currentTarget.style.boxShadow='0 8px 24px rgba(37,99,235,0.12)'; e.currentTarget.style.borderColor='#2563eb'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow='0 1px 4px rgba(0,0,0,0.05)'; e.currentTarget.style.borderColor='#e2e8f0'; }}>

      <div style={{width:'48px', height:'48px', background:'linear-gradient(135deg, #2563eb, #7c3aed)', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontSize:'1.2rem', flexShrink:0}}>✈</div>

      <div style={{flex:1}}>
        <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
          <div style={{textAlign:'center'}}>
            <div style={{fontSize:'1.5rem', fontWeight:'800', color:'#0f172a'}}>{flight.departure}</div>
            <div style={{fontSize:'0.85rem', fontWeight:'600', color:'#2563eb'}}>{flight.origin}</div>
            <div style={{fontSize:'0.75rem', color:'#94a3b8'}}>{flight.origin_city}</div>
          </div>
          <div style={{flex:1, textAlign:'center'}}>
            <div style={{fontSize:'0.75rem', color:'#94a3b8', marginBottom:'4px'}}>{flight.duration}</div>
            <div style={{height:'2px', background:'linear-gradient(90deg, #2563eb, #7c3aed)', borderRadius:'2px', position:'relative'}}>
              <div style={{position:'absolute', right:'-4px', top:'-4px', width:'10px', height:'10px', borderRadius:'50%', background:'#7c3aed'}}/>
            </div>
            <div style={{fontSize:'0.72rem', color:'#64748b', marginTop:'4px'}}>Direct</div>
          </div>
          <div style={{textAlign:'center'}}>
            <div style={{fontSize:'1.5rem', fontWeight:'800', color:'#0f172a'}}>{flight.arrival}</div>
            <div style={{fontSize:'0.85rem', fontWeight:'600', color:'#2563eb'}}>{flight.dest}</div>
            <div style={{fontSize:'0.75rem', color:'#94a3b8'}}>{flight.dest_city}</div>
          </div>
        </div>
      </div>

      <div style={{textAlign:'center', minWidth:'100px'}}>
        <div style={{fontSize:'0.75rem', color:'#94a3b8', marginBottom:'4px'}}>{flight.number}</div>
        <div style={{fontSize:'0.8rem', color:'#64748b', marginBottom:'4px'}}>{flight.aircraft}</div>
        <StatusBadge status={flight.class}/>
      </div>

      <div style={{textAlign:'center', minWidth:'130px'}}>
        <div style={{fontSize:'0.75rem', color:'#94a3b8'}}>from</div>
        <div style={{fontSize:'1.75rem', fontWeight:'800', color:'#059669'}}>${flight.price}</div>
        <div style={{fontSize:'0.75rem', color:'#94a3b8', marginBottom:'8px'}}>{flight.available} seats left</div>
        <button onClick={() => selectFlight(flight)}
          style={{padding:'0.5rem 1.25rem', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', border:'none', borderRadius:'8px', fontSize:'0.85rem', fontWeight:'700', cursor:'pointer', width:'100%'}}>
          Select →
        </button>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:'100vh', background:'#f8fafc'}}>
      <div style={{background:'linear-gradient(135deg, #0f172a, #1e3a5f)', padding:'1.5rem 2rem', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div style={{display:'flex', alignItems:'center', gap:'12px', cursor:'pointer'}} onClick={() => router.get('/search')}>
          <span style={{fontSize:'1.5rem', fontWeight:'800', color:'white'}}>✈ SkyJet</span>
        </div>
        <div style={{background:'rgba(255,255,255,0.1)', borderRadius:'12px', padding:'0.75rem 1.5rem', display:'flex', gap:'1.5rem', alignItems:'center'}}>
          <span style={{color:'white', fontWeight:'700'}}>{search.from} → {search.to}</span>
          <span style={{color:'#94a3b8', fontSize:'0.875rem'}}>{search.date}</span>
          <span style={{color:'#94a3b8', fontSize:'0.875rem'}}>{search.passengers} pax · {search.class}</span>
          <button onClick={() => router.get('/search')}
            style={{background:'rgba(255,255,255,0.15)', border:'1px solid rgba(255,255,255,0.3)', color:'white', padding:'0.4rem 1rem', borderRadius:'8px', fontSize:'0.8rem', cursor:'pointer'}}>
            Modify
          </button>
        </div>
      </div>

      <div style={{maxWidth:'900px', margin:'0 auto', padding:'2rem'}}>
        <div style={{marginBottom:'2rem'}}>
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1rem'}}>
            <h2 style={{fontSize:'1.1rem', fontWeight:'700', color:'#0f172a'}}>
              ✈ {search.from} → {search.to}
              <span style={{fontSize:'0.875rem', fontWeight:'400', color:'#64748b', marginLeft:'8px'}}>{search.date}</span>
            </h2>
            <span style={{fontSize:'0.875rem', color:'#64748b'}}>{outbound.length} flights found</span>
          </div>

          {outbound.length === 0 ? (
            <div style={{textAlign:'center', padding:'3rem', background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0'}}>
              <div style={{fontSize:'3rem', marginBottom:'1rem'}}>🔍</div>
              <div style={{fontSize:'1.1rem', fontWeight:'600', color:'#475569'}}>No flights found</div>
              <div style={{color:'#94a3b8', marginTop:'0.5rem'}}>Try a different date or route</div>
              <button onClick={() => router.get('/search')}
                style={{marginTop:'1rem', padding:'0.75rem 1.5rem', background:'#2563eb', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600'}}>
                Search again
              </button>
            </div>
          ) : (
            outbound.map(f => <FlightCard key={f.id} flight={f}/>)
          )}
        </div>

        {returnFlights?.length > 0 && (
          <div>
            <h2 style={{fontSize:'1.1rem', fontWeight:'700', color:'#0f172a', marginBottom:'1rem'}}>
              ✈ Return — {search.to} → {search.from}
              <span style={{fontSize:'0.875rem', fontWeight:'400', color:'#64748b', marginLeft:'8px'}}>{search.return_date}</span>
            </h2>
            {returnFlights.map(f => <FlightCard key={f.id} flight={f}/>)}
          </div>
        )}
      </div>
    </div>
  );
}
