import { router } from '@inertiajs/react';

export default function BoardingPass({ boarding }) {
  const classColor = {
    economy:  '#2563eb',
    business: '#7c3aed',
    first:    '#ca8a04',
  };

  return (
    <div style={{minHeight:'100vh', background:'#f1f5f9', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'2rem'}}>

      <div style={{marginBottom:'1.5rem', textAlign:'center'}}>
        <h1 style={{fontSize:'1.5rem', fontWeight:'800', color:'#0f172a'}}>🎫 Boarding Pass</h1>
        <p style={{color:'#64748b', fontSize:'0.875rem'}}>Present this at the gate</p>
      </div>

      {/* Boarding pass card */}
      <div style={{width:'100%', maxWidth:'560px', background:'white', borderRadius:'1.5rem', overflow:'hidden', boxShadow:'0 20px 60px rgba(0,0,0,0.15)'}}>

        {/* Top colored bar */}
        <div style={{height:'6px', background:`linear-gradient(90deg, #2563eb, #7c3aed, ${classColor[boarding.class]??'#2563eb'})`}}/>

        {/* Header */}
        <div style={{background:'linear-gradient(135deg, #0f172a, #1e3a5f)', padding:'1.5rem 2rem'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem'}}>
            <span style={{color:'white', fontSize:'1.25rem', fontWeight:'800'}}>✈ SkyJet</span>
            <span style={{background:`${classColor[boarding.class]??'#2563eb'}22`, color: classColor[boarding.class]??'#2563eb', border:`1px solid ${classColor[boarding.class]??'#2563eb'}44`, padding:'4px 14px', borderRadius:'9999px', fontSize:'0.8rem', fontWeight:'700', textTransform:'uppercase', letterSpacing:'0.05em'}}>
              {boarding.class}
            </span>
          </div>

          {/* Route */}
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div>
              <div style={{fontSize:'3rem', fontWeight:'900', color:'white', letterSpacing:'-0.02em', lineHeight:1}}>{boarding.origin}</div>
              <div style={{color:'#94a3b8', fontSize:'0.875rem', marginTop:'4px'}}>{boarding.origin_city}</div>
            </div>
            <div style={{textAlign:'center', flex:1}}>
              <div style={{color:'rgba(255,255,255,0.3)', fontSize:'1.5rem', letterSpacing:'4px'}}>── ✈ ──</div>
              <div style={{color:'#64748b', fontSize:'0.75rem', marginTop:'4px'}}>Direct</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:'3rem', fontWeight:'900', color:'white', letterSpacing:'-0.02em', lineHeight:1}}>{boarding.dest}</div>
              <div style={{color:'#94a3b8', fontSize:'0.875rem', marginTop:'4px'}}>{boarding.dest_city}</div>
            </div>
          </div>
        </div>

        {/* Dashed separator */}
        <div style={{display:'flex', alignItems:'center', padding:'0 1.5rem', background:'white', position:'relative'}}>
          <div style={{width:'28px', height:'28px', borderRadius:'50%', background:'#f1f5f9', position:'absolute', left:'-14px', border:'1px solid #e2e8f0'}}/>
          <div style={{flex:1, borderTop:'2px dashed #e2e8f0'}}/>
          <div style={{width:'28px', height:'28px', borderRadius:'50%', background:'#f1f5f9', position:'absolute', right:'-14px', border:'1px solid #e2e8f0'}}/>
        </div>

        {/* Details grid */}
        <div style={{padding:'1.5rem 2rem'}}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem', marginBottom:'1.5rem'}}>
            {[
              ['Flight',    boarding.flight],
              ['Date',      boarding.departure.split(' ').slice(0,3).join(' ')],
              ['Departs',   boarding.departure.split(' ')[3] ?? ''],
              ['Arrives',   boarding.arrival.split(' ')[3] ?? ''],
              ['Terminal',  boarding.terminal ?? '—'],
              ['Gate',      boarding.gate ?? '—'],
              ['Seat',      boarding.seat],
              ['Baggage',   boarding.baggage],
            ].map(([k,v]) => (
              <div key={k} style={{textAlign:'center'}}>
                <div style={{fontSize:'0.65rem', color:'#94a3b8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'4px'}}>{k}</div>
                <div style={{fontSize:'0.95rem', fontWeight:'800', color:'#1e293b'}}>{v}</div>
              </div>
            ))}
          </div>

          {/* Passenger */}
          <div style={{background:'#f8fafc', borderRadius:'0.875rem', padding:'1rem', marginBottom:'1rem', display:'flex', alignItems:'center', gap:'1rem'}}>
            <div style={{width:'44px', height:'44px', borderRadius:'50%', background:'linear-gradient(135deg, #2563eb, #7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', fontWeight:'800', color:'white', flexShrink:0}}>
              {boarding.initials}
            </div>
            <div>
              <div style={{fontSize:'0.7rem', color:'#94a3b8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.05em'}}>Passenger</div>
              <div style={{fontSize:'1.1rem', fontWeight:'800', color:'#0f172a'}}>{boarding.passenger}</div>
            </div>
          </div>

          {/* PNR barcode style */}
          <div style={{background:'linear-gradient(135deg, #eff6ff, #f5f3ff)', border:'1.5px solid #c7d2fe', borderRadius:'0.875rem', padding:'1rem', textAlign:'center', marginBottom:'1rem'}}>
            <div style={{fontSize:'0.65rem', color:'#7c3aed', fontWeight:'700', textTransform:'uppercase', letterSpacing:'0.12em', marginBottom:'6px'}}>Booking Reference</div>
            <div style={{fontSize:'2rem', fontWeight:'900', color:'#2563eb', letterSpacing:'0.15em', fontFamily:'monospace'}}>{boarding.pnr}</div>
            {/* Fake barcode */}
            <div style={{display:'flex', justifyContent:'center', gap:'1px', marginTop:'10px', height:'36px', alignItems:'stretch'}}>
              {Array.from({length:52}).map((_,i) => (
                <div key={i} style={{width: [1,2,1,3,1,2,1,1,3,2][i%10]+'px', background: i%3===0?'#1e293b':i%5===0?'#475569':'#0f172a', borderRadius:'1px', opacity: 0.7+Math.random()*0.3}}/>
              ))}
            </div>
          </div>

          {boarding.checked_in_at && (
            <div style={{textAlign:'center', fontSize:'0.75rem', color:'#94a3b8'}}>
              ✓ Checked in at {boarding.checked_in_at}
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div style={{display:'flex', gap:'1rem', marginTop:'1.5rem', flexWrap:'wrap', justifyContent:'center'}}>
        <button onClick={() => window.print()}
          style={{padding:'0.75rem 1.5rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontWeight:'700', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', fontSize:'0.9rem'}}>
          🖨️ Print boarding pass
        </button>
        <button onClick={() => router.get('/search')}
          style={{padding:'0.75rem 1.5rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', cursor:'pointer', fontWeight:'600', background:'white', color:'#475569', fontSize:'0.9rem'}}>
          ✈ Book another flight
        </button>
        <button onClick={() => router.get('/')}
          style={{padding:'0.75rem 1.5rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', cursor:'pointer', fontWeight:'600', background:'white', color:'#475569', fontSize:'0.9rem'}}>
          📊 Dashboard
        </button>
      </div>
    </div>
  );
}
