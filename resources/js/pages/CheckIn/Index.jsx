import { router } from '@inertiajs/react';
import HomeButton from '@/components/HomeButton';
import { useState } from 'react';
import axios from 'axios';

export default function CheckInIndex() {
  const [pnr,     setPnr]     = useState('');
  const [booking, setBooking] = useState(null);
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(false);

  const lookup = async () => {
    if (!pnr.trim()) return;
    setLoading(true); setError(''); setBooking(null);
    try {
      const res = await axios.get('/checkin/lookup', { params: { pnr: pnr.trim().toUpperCase() } });
      setBooking(res.data.booking);
    } catch (err) {
      setError(err.response?.data?.error ?? 'Something went wrong');
    } finally { setLoading(false); }
  };

  const confirmCheckIn = async () => {
    setLoading(true);
    try {
      await axios.post('/checkin/confirm', { pnr: booking.pnr });
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.error ?? 'Check-in failed');
    } finally { setLoading(false); }
  };

  const viewBoardingPass = () => {
    router.get('/checkin/boarding-pass', { pnr: booking.pnr });
  };

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'2rem'}}>
      <HomeButton />

      {/* Logo */}
      <div style={{textAlign:'center', marginBottom:'2rem'}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', marginBottom:'6px', cursor:'pointer'}} onClick={() => router.get('/search')}>
          <div style={{width:'42px', height:'42px', background:'linear-gradient(135deg, #2563eb, #7c3aed)', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px'}}>✈</div>
          <span style={{fontSize:'2rem', fontWeight:'800', color:'white'}}>SkyJet</span>
        </div>
        <p style={{color:'#94a3b8', fontSize:'0.95rem'}}>Online Check-In</p>
      </div>

      <div style={{background:'white', borderRadius:'1.5rem', padding:'2rem', width:'100%', maxWidth:'520px', boxShadow:'0 25px 60px rgba(0,0,0,0.4)'}}>

        {!done ? (
          <>
            <h2 style={{fontSize:'1.25rem', fontWeight:'700', color:'#0f172a', marginBottom:'0.5rem'}}>Web Check-In</h2>
            <p style={{color:'#64748b', fontSize:'0.875rem', marginBottom:'1.5rem'}}>Enter your booking reference to check in online</p>

            {/* PNR input */}
            <div style={{marginBottom:'1rem'}}>
              <label style={{fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.05em'}}>Booking reference (PNR)</label>
              <div style={{display:'flex', gap:'0.75rem'}}>
                <input
                  value={pnr}
                  onChange={e => setPnr(e.target.value.toUpperCase())}
                  onKeyDown={e => e.key === 'Enter' && lookup()}
                  placeholder="e.g. PNRABC123"
                  style={{flex:1, padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', fontSize:'1rem', fontWeight:'600', letterSpacing:'0.05em', outline:'none', background:'#f8fafc', fontFamily:'monospace'}}
                />
                <button onClick={lookup} disabled={loading}
                  style={{padding:'0.875rem 1.25rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontWeight:'700', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', fontSize:'0.9rem', whiteSpace:'nowrap'}}>
                  {loading ? '...' : 'Find'}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{background:'#fef2f2', border:'1px solid #fecaca', borderRadius:'0.75rem', padding:'0.875rem', marginBottom:'1rem', display:'flex', alignItems:'center', gap:'8px'}}>
                <span style={{fontSize:'1rem'}}>⚠️</span>
                <span style={{color:'#dc2626', fontSize:'0.875rem', fontWeight:'500'}}>{error}</span>
              </div>
            )}

            {/* Booking found */}
            {booking && (
              <div style={{marginTop:'1rem'}}>
                <div style={{background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:'0.75rem', padding:'1rem', marginBottom:'1rem', display:'flex', alignItems:'center', gap:'8px'}}>
                  <span>✅</span>
                  <span style={{color:'#15803d', fontSize:'0.875rem', fontWeight:'600'}}>Booking found! Please confirm your details below.</span>
                </div>

                {/* Flight card */}
                <div style={{background:'linear-gradient(135deg, #0f172a, #1e3a5f)', borderRadius:'1rem', padding:'1.25rem', marginBottom:'1rem', color:'white'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1rem'}}>
                    <div>
                      <div style={{fontSize:'0.7rem', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.05em'}}>Flight</div>
                      <div style={{fontSize:'1.1rem', fontWeight:'800'}}>{booking.flight}</div>
                    </div>
                    <div style={{background:'rgba(255,255,255,0.15)', padding:'4px 12px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'600', textTransform:'capitalize'}}>
                      {booking.class}
                    </div>
                  </div>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <div>
                      <div style={{fontSize:'1.5rem', fontWeight:'900'}}>{booking.origin}</div>
                      <div style={{fontSize:'0.75rem', color:'#94a3b8'}}>{booking.origin_city}</div>
                      <div style={{fontSize:'0.875rem', fontWeight:'600', marginTop:'2px'}}>{booking.departure.split(' ')[3]}</div>
                    </div>
                    <div style={{textAlign:'center', color:'rgba(255,255,255,0.5)'}}>─ ✈ ─</div>
                    <div style={{textAlign:'right'}}>
                      <div style={{fontSize:'1.5rem', fontWeight:'900'}}>{booking.dest}</div>
                      <div style={{fontSize:'0.75rem', color:'#94a3b8'}}>{booking.dest_city}</div>
                      <div style={{fontSize:'0.875rem', fontWeight:'600', marginTop:'2px'}}>{booking.arrival.split(' ')[3]}</div>
                    </div>
                  </div>
                </div>

                {/* Passenger + seat details */}
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem', marginBottom:'1rem'}}>
                  {[
                    ['Passenger', booking.passenger],
                    ['Seat',      booking.seat],
                    ['Gate',      `${booking.terminal}${booking.gate}`],
                    ['Baggage',   booking.baggage],
                  ].map(([k,v]) => (
                    <div key={k} style={{background:'#f8fafc', borderRadius:'0.6rem', padding:'0.75rem'}}>
                      <div style={{fontSize:'0.7rem', color:'#94a3b8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:'2px'}}>{k}</div>
                      <div style={{fontSize:'0.9rem', fontWeight:'700', color:'#1e293b'}}>{v}</div>
                    </div>
                  ))}
                </div>

                <button onClick={confirmCheckIn} disabled={loading}
                  style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'1rem', fontWeight:'700',
                    background:'linear-gradient(135deg, #10b981, #059669)', color:'white',
                    boxShadow:'0 4px 15px rgba(16,185,129,0.4)', transition:'all 0.2s'}}>
                  {loading ? 'Processing...' : '✓ Confirm Check-In'}
                </button>
              </div>
            )}
          </>
        ) : (
          /* Success state */
          <div style={{textAlign:'center', padding:'1rem 0'}}>
            <div style={{width:'70px', height:'70px', background:'linear-gradient(135deg, #10b981, #059669)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', margin:'0 auto 1rem', boxShadow:'0 8px 24px rgba(16,185,129,0.4)'}}>
              ✓
            </div>
            <h2 style={{fontSize:'1.5rem', fontWeight:'800', color:'#0f172a', marginBottom:'8px'}}>Check-In Complete!</h2>
            <p style={{color:'#64748b', marginBottom:'0.5rem'}}>You're all set for your flight.</p>
            <div style={{background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:'0.75rem', padding:'1rem', marginBottom:'1.5rem', display:'inline-block'}}>
              <div style={{fontSize:'0.7rem', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.1em'}}>Your PNR</div>
              <div style={{fontSize:'1.5rem', fontWeight:'900', color:'#2563eb', fontFamily:'monospace', letterSpacing:'0.1em'}}>{booking?.pnr}</div>
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:'0.75rem'}}>
              <button onClick={viewBoardingPass}
                style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'1rem', fontWeight:'700',
                  background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', boxShadow:'0 4px 15px rgba(37,99,235,0.4)'}}>
                🎫 View Boarding Pass
              </button>
              <button onClick={() => router.get('/search')}
                style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', cursor:'pointer', fontSize:'0.9rem', fontWeight:'600', background:'white', color:'#475569'}}>
                Book another flight
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{marginTop:'1.5rem', display:'flex', gap:'2rem', color:'#64748b', fontSize:'0.8rem'}}>
        <span>✓ Check-in opens 24h before departure</span>
        <span>✓ Free seat selection</span>
      </div>
    </div>
  );
}
