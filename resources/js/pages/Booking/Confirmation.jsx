import { router } from '@inertiajs/react';
import HomeButton from '@/components/HomeButton';

export default function Confirmation({ booking }) {
  return (
    <div style={{minHeight:'100vh', background:'#f8fafc', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'2rem'}}>
      <HomeButton />

      {/* Success animation */}
      <div style={{textAlign:'center', marginBottom:'2rem'}}>
        <div style={{width:'80px', height:'80px', background:'linear-gradient(135deg, #10b981, #059669)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2.5rem', margin:'0 auto 1rem', boxShadow:'0 8px 24px rgba(16,185,129,0.4)'}}>
          ✓
        </div>
        <h1 style={{fontSize:'1.75rem', fontWeight:'800', color:'#0f172a', marginBottom:'8px'}}>Booking Confirmed!</h1>
        <p style={{color:'#64748b', fontSize:'1rem'}}>Your flight has been successfully booked.</p>
      </div>

      {/* Boarding pass */}
      <div style={{background:'white', borderRadius:'1.5rem', border:'1px solid #e2e8f0', width:'100%', maxWidth:'520px', overflow:'hidden', boxShadow:'0 20px 50px rgba(0,0,0,0.1)'}}>

        {/* Top */}
        <div style={{background:'linear-gradient(135deg, #0f172a, #1e3a5f)', padding:'1.5rem 2rem'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <span style={{color:'white', fontSize:'1.25rem', fontWeight:'800'}}>✈ SkyJet</span>
            <span style={{background:'rgba(255,255,255,0.15)', color:'white', padding:'4px 12px', borderRadius:'9999px', fontSize:'0.8rem', fontWeight:'600', textTransform:'capitalize'}}>{booking.class}</span>
          </div>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginTop:'1.5rem'}}>
            <div>
              <div style={{fontSize:'2.5rem', fontWeight:'900', color:'white', letterSpacing:'-0.02em'}}>{booking.origin}</div>
              <div style={{color:'#94a3b8', fontSize:'0.875rem'}}>{booking.origin_city}</div>
            </div>
            <div style={{textAlign:'center', color:'rgba(255,255,255,0.6)', fontSize:'1.5rem'}}>✈ ─ ─ ─</div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:'2.5rem', fontWeight:'900', color:'white', letterSpacing:'-0.02em'}}>{booking.dest}</div>
              <div style={{color:'#94a3b8', fontSize:'0.875rem'}}>{booking.dest_city}</div>
            </div>
          </div>
        </div>

        {/* Dashed divider */}
        <div style={{display:'flex', alignItems:'center', padding:'0 1.5rem', margin:'-1px 0'}}>
          <div style={{width:'20px', height:'20px', borderRadius:'50%', background:'#f8fafc', border:'1px solid #e2e8f0', flexShrink:0, marginLeft:'-30px'}}/>
          <div style={{flex:1, borderTop:'2px dashed #e2e8f0', margin:'0 8px'}}/>
          <div style={{width:'20px', height:'20px', borderRadius:'50%', background:'#f8fafc', border:'1px solid #e2e8f0', flexShrink:0, marginRight:'-30px'}}/>
        </div>

        {/* Details */}
        <div style={{padding:'1.5rem 2rem'}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'1rem', marginBottom:'1.5rem'}}>
            {[
              ['Flight',    booking.flight],
              ['Seat',      booking.seat],
              ['Departure', booking.departure.split(' ')[3] ?? booking.departure],
            ].map(([k,v]) => (
              <div key={k} style={{textAlign:'center'}}>
                <div style={{fontSize:'0.7rem', color:'#94a3b8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'4px'}}>{k}</div>
                <div style={{fontSize:'1rem', fontWeight:'700', color:'#1e293b'}}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{background:'#f8fafc', borderRadius:'0.75rem', padding:'1rem', marginBottom:'1rem'}}>
            <div style={{fontSize:'0.7rem', color:'#94a3b8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'4px'}}>Passenger</div>
            <div style={{fontSize:'1rem', fontWeight:'700', color:'#1e293b'}}>{booking.passenger}</div>
            <div style={{fontSize:'0.8rem', color:'#64748b'}}>{booking.email}</div>
          </div>

          {/* PNR */}
          <div style={{background:'linear-gradient(135deg, #eff6ff, #f5f3ff)', border:'1.5px solid #c7d2fe', borderRadius:'0.75rem', padding:'1rem', textAlign:'center'}}>
            <div style={{fontSize:'0.7rem', color:'#7c3aed', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:'4px'}}>Booking reference (PNR)</div>
            <div style={{fontSize:'1.75rem', fontWeight:'900', color:'#2563eb', letterSpacing:'0.1em', fontFamily:'monospace'}}>{booking.pnr}</div>
          </div>

          <div style={{display:'flex', justifyContent:'space-between', marginTop:'1rem', fontSize:'0.875rem', color:'#475569'}}>
            <span>Total paid</span>
            <span style={{fontWeight:'800', color:'#059669', fontSize:'1rem'}}>${booking.total}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{display:'flex', gap:'1rem', marginTop:'1.5rem', flexWrap:'wrap', justifyContent:'center'}}>
        <button onClick={() => router.get('/search')}
          style={{padding:'0.75rem 1.5rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontWeight:'700', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', fontSize:'0.9rem'}}>
          ✈ Book another flight
        </button>
        <button onClick={() => router.get('/bookings')}
          style={{padding:'0.75rem 1.5rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', cursor:'pointer', fontWeight:'600', background:'white', color:'#475569', fontSize:'0.9rem'}}>
          📋 View my bookings
        </button>
      </div>
    </div>
  );
}
