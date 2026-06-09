import { router } from '@inertiajs/react';
import HomeButton from '@/components/HomeButton';
import { useState } from 'react';

export default function SeatSelection({ flight, seats, search }) {
  const [selected, setSelected] = useState(null);

  const getClass = (seatNo) => {
    const row = parseInt(seatNo);
    if (row <= 3)  return 'first';
    if (row <= 10) return 'business';
    return 'economy';
  };

  const getPrice = (seatNo) => {
    const cls = getClass(seatNo);
    if (cls === 'first')    return flight.first_price;
    if (cls === 'business') return flight.business_price;
    return flight.economy_price;
  };

  const proceed = () => {
    console.log('proceed called, selected:', selected);
    if (!selected) {
      alert('Please select a seat first!');
      return;
    }
    const params = {
      flight_id: flight.id,
      seat:      selected,
      class:     getClass(selected),
    };
    console.log('navigating to /booking/passenger with:', params);
    router.get('/booking/passenger', params);
  };

  const classColors = {
    first:    { bg:'#fef9c3', border:'#ca8a04', selected:'#ca8a04' },
    business: { bg:'#ede9fe', border:'#7c3aed', selected:'#7c3aed' },
    economy:  { bg:'#dbeafe', border:'#2563eb', selected:'#2563eb' },
  };

  const rows = {};
  seats.forEach(s => {
    if (!rows[s.row]) rows[s.row] = {};
    rows[s.row][s.col] = s;
  });

  const price    = selected ? getPrice(selected) : null;
  const selClass = selected ? getClass(selected) : null;

  return (
    <div style={{minHeight:'100vh', background:'#f8fafc'}}>
      <HomeButton />

      {/* Header */}
      <div style={{background:'linear-gradient(135deg, #0f172a, #1e3a5f)', padding:'1rem 2rem', display:'flex', alignItems:'center', gap:'1rem'}}>
        <span style={{color:'white', fontSize:'1.25rem', fontWeight:'800', cursor:'pointer'}} onClick={() => router.get('/search')}>✈ SkyJet</span>
        <span style={{color:'#94a3b8'}}>›</span>
        <span style={{color:'white', fontSize:'0.875rem'}}>{flight.origin} → {flight.dest}</span>
      </div>

      {/* Steps */}
      <div style={{background:'white', borderBottom:'1px solid #e2e8f0', padding:'0.875rem 2rem'}}>
        <div style={{display:'flex', gap:'2rem', justifyContent:'center'}}>
          {['Search','Select seat','Passenger details','Confirmation'].map((s,i) => (
            <div key={s} style={{display:'flex', alignItems:'center', gap:'6px'}}>
              <div style={{width:'24px', height:'24px', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight:'700',
                background: i===1 ? '#2563eb' : i<1 ? '#10b981' : '#e2e8f0',
                color: i<=1 ? 'white' : '#94a3b8'}}>
                {i<1 ? '✓' : i+1}
              </div>
              <span style={{fontSize:'0.8rem', fontWeight: i===1?'600':'400', color: i===1?'#1e293b':'#94a3b8'}}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{maxWidth:'1000px', margin:'0 auto', padding:'1.5rem', display:'grid', gridTemplateColumns:'1fr 300px', gap:'1.5rem', alignItems:'start'}}>

        {/* Seat map */}
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
          <h2 style={{fontSize:'1rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>Select your seat — {flight.number}</h2>

          <div style={{display:'flex', gap:'1rem', marginBottom:'1.25rem', flexWrap:'wrap'}}>
            {[['#fef9c3','#ca8a04','First'],['#ede9fe','#7c3aed','Business'],['#dbeafe','#2563eb','Economy']].map(([bg,border,label]) => (
              <div key={label} style={{display:'flex', alignItems:'center', gap:'5px', fontSize:'0.78rem'}}>
                <div style={{width:'18px', height:'18px', borderRadius:'3px', background:bg, border:`2px solid ${border}`}}/>
                <span style={{color:'#475569', fontWeight:'500'}}>{label}</span>
              </div>
            ))}
            <div style={{display:'flex', alignItems:'center', gap:'5px', fontSize:'0.78rem'}}>
              <div style={{width:'18px', height:'18px', borderRadius:'3px', background:'#f1f5f9', border:'2px solid #e2e8f0'}}/>
              <span style={{color:'#94a3b8'}}>Taken</span>
            </div>
          </div>

          <div style={{textAlign:'center', fontSize:'1.5rem', marginBottom:'4px'}}>✈</div>

          <div style={{display:'grid', gridTemplateColumns:'28px repeat(3,30px) 14px repeat(3,30px)', gap:'3px', justifyContent:'center', marginBottom:'4px'}}>
            {['','A','B','C','','D','E','F'].map((c,i) => (
              <div key={i} style={{textAlign:'center', fontSize:'0.65rem', fontWeight:'700', color:'#94a3b8'}}>{c}</div>
            ))}
          </div>

          <div style={{maxHeight:'480px', overflowY:'auto'}}>
            {Object.entries(rows).map(([row, cols]) => {
              const cls = parseInt(row)<=3 ? 'first' : parseInt(row)<=10 ? 'business' : 'economy';
              const c   = classColors[cls];
              return (
                <div key={row} style={{display:'grid', gridTemplateColumns:'28px repeat(3,30px) 14px repeat(3,30px)', gap:'3px', justifyContent:'center', marginBottom:'3px', alignItems:'center'}}>
                  <div style={{fontSize:'0.65rem', color:'#94a3b8', textAlign:'center', fontWeight:'600'}}>{row}</div>
                  {['A','B','C','_','D','E','F'].map((col) => {
                    if (col === '_') return <div key="_"/>;
                    const s    = cols[col];
                    if (!s) return <div key={col} style={{width:'30px', height:'26px'}}/>;
                    const isSel = selected === s.number;
                    return (
                      <div key={col}
                        onClick={() => { if (!s.taken) { setSelected(isSel ? null : s.number); } }}
                        style={{width:'30px', height:'26px', borderRadius:'4px 4px 2px 2px',
                          cursor: s.taken ? 'not-allowed' : 'pointer',
                          transition:'all 0.12s',
                          background: s.taken ? '#f1f5f9' : isSel ? c.selected : c.bg,
                          border: `2px solid ${s.taken ? '#e2e8f0' : isSel ? c.selected : c.border}`,
                          display:'flex', alignItems:'center', justifyContent:'center',
                          fontSize:'0.55rem', fontWeight:'700',
                          color: s.taken ? '#cbd5e1' : isSel ? 'white' : c.border,
                          transform: isSel ? 'scale(1.15)' : 'scale(1)',
                        }}>
                        {isSel ? '✓' : s.taken ? '×' : ''}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right panel */}
        <div style={{position:'sticky', top:'1rem', display:'flex', flexDirection:'column', gap:'1rem'}}>

          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
            <div style={{fontSize:'0.7rem', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'0.75rem'}}>Flight details</div>
            <div style={{fontSize:'1.1rem', fontWeight:'800', color:'#0f172a', marginBottom:'2px'}}>{flight.origin} → {flight.dest}</div>
            <div style={{fontSize:'0.8rem', color:'#64748b', marginBottom:'0.875rem'}}>{flight.departure} · {flight.duration}</div>
            {[['Flight',flight.number],['Aircraft',flight.aircraft],['Arrival',flight.arrival]].map(([k,v]) => (
              <div key={k} style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#475569', marginBottom:'5px'}}>
                <span>{k}</span><span style={{fontWeight:'600'}}>{v}</span>
              </div>
            ))}
          </div>

          {selected ? (
            <div style={{background:'linear-gradient(135deg, #eff6ff, #f5f3ff)', borderRadius:'1rem', border:'1px solid #c7d2fe', padding:'1.25rem'}}>
              <div style={{fontSize:'0.7rem', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'0.5rem'}}>Selected</div>
              <div style={{fontSize:'2rem', fontWeight:'900', color:'#2563eb'}}>{selected}</div>
              <div style={{fontSize:'0.8rem', color:'#7c3aed', fontWeight:'600', textTransform:'capitalize', marginBottom:'0.75rem'}}>{selClass} Class</div>
              <div style={{borderTop:'1px solid #c7d2fe', paddingTop:'0.75rem'}}>
                <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#475569', marginBottom:'3px'}}>
                  <span>Fare</span><span>${price}</span>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#475569', marginBottom:'6px'}}>
                  <span>Taxes 12%</span><span>${(price*0.12).toFixed(2)}</span>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', fontSize:'1rem', fontWeight:'800', color:'#059669'}}>
                  <span>Total</span><span>${(price*1.12).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{background:'#f8fafc', borderRadius:'1rem', border:'2px dashed #e2e8f0', padding:'1.5rem', textAlign:'center'}}>
              <div style={{fontSize:'2rem', marginBottom:'6px'}}>💺</div>
              <div style={{fontSize:'0.85rem', color:'#94a3b8'}}>Click a seat to select</div>
            </div>
          )}

          {/* BUTTON — onclick directly */}
          <button
            type="button"
            onClick={proceed}
            style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'none',
              cursor:'pointer', fontSize:'0.95rem', fontWeight:'700',
              background: selected ? 'linear-gradient(135deg, #2563eb, #7c3aed)' : '#cbd5e1',
              color: 'white',
              boxShadow: selected ? '0 4px 15px rgba(37,99,235,0.35)' : 'none',
              transition:'all 0.2s', zIndex:10}}>
            {selected ? `Continue with ${selected} →` : 'Select a seat to continue'}
          </button>

          {selected && (
            <p style={{textAlign:'center', fontSize:'0.75rem', color:'#94a3b8'}}>
              Seat {selected} · {selClass} · ${price}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
