import { router } from '@inertiajs/react';
import StatusBadge from '../../components/StatusBadge';

export default function ProfileDashboard({ user, bookings, stats }) {

  const cancel = (pnr) => {
    if (!confirm('Cancel this booking?')) return;
    router.post('/my-trips/cancel', { pnr });
  };

  return (
    <div style={{minHeight:'100vh', background:'#f8fafc'}}>

      {/* Header */}
      <div style={{background:'linear-gradient(135deg, #0f172a, #1e3a5f)', padding:'1rem 2rem'}}>
        <div style={{maxWidth:'1000px', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <div style={{display:'flex', alignItems:'center', gap:'16px'}}>
            <button onClick={() => window.history.back()}
              style={{width:'34px', height:'34px', borderRadius:'8px', border:'1px solid rgba(255,255,255,0.2)', background:'rgba(255,255,255,0.1)', cursor:'pointer', color:'white', fontSize:'18px', display:'flex', alignItems:'center', justifyContent:'center'}}>
              ←
            </button>
            <span style={{color:'white', fontSize:'1.25rem', fontWeight:'800', cursor:'pointer'}} onClick={() => router.get('/search')}>✈ SkyJet</span>
          </div>
          <div style={{display:'flex', gap:'0.75rem'}}>
            <button onClick={() => router.get('/')}
              style={{background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)', color:'white', padding:'0.5rem 1rem', borderRadius:'8px', cursor:'pointer', fontSize:'0.875rem', fontWeight:'500'}}>
              📊 Dashboard
            </button>
            <button onClick={() => router.get('/search')}
              style={{background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)', color:'white', padding:'0.5rem 1rem', borderRadius:'8px', cursor:'pointer', fontSize:'0.875rem', fontWeight:'500'}}>
              ✈ Book Flight
            </button>
            <button onClick={() => router.get('/checkin')}
              style={{background:'rgba(16,185,129,0.2)', border:'1px solid rgba(16,185,129,0.4)', color:'#6ee7b7', padding:'0.5rem 1rem', borderRadius:'8px', cursor:'pointer', fontSize:'0.875rem', fontWeight:'600'}}>
              ✓ Check-In
            </button>
            <button onClick={() => router.post('/logout')}
              style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'#94a3b8', padding:'0.5rem 1rem', borderRadius:'8px', cursor:'pointer', fontSize:'0.875rem'}}>
              Logout
            </button>
          </div>
        </div>
      </div>

      <div style={{maxWidth:'1000px', margin:'0 auto', padding:'2rem'}}>

        {/* Profile */}
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem', marginBottom:'1.5rem', display:'flex', alignItems:'center', gap:'1.5rem', boxShadow:'0 1px 4px rgba(0,0,0,0.04)'}}>
          <div style={{width:'56px', height:'56px', borderRadius:'50%', background:'linear-gradient(135deg, #2563eb, #7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.25rem', fontWeight:'800', color:'white', flexShrink:0}}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{fontSize:'1.1rem', fontWeight:'800', color:'#0f172a'}}>{user.name}</div>
            <div style={{fontSize:'0.875rem', color:'#64748b'}}>{user.email}</div>
          </div>
        </div>

        {/* Stats */}
        <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem', marginBottom:'1.5rem'}}>
          {[
            { label:'Total flights',  value: stats.total,      color:'#2563eb', bg:'#eff6ff' },
            { label:'Upcoming',       value: stats.upcoming,   color:'#7c3aed', bg:'#f5f3ff' },
            { label:'Checked in',     value: stats.checked_in, color:'#059669', bg:'#f0fdf4' },
            { label:'Cancelled',      value: stats.cancelled,  color:'#dc2626', bg:'#fef2f2' },
          ].map(s => (
            <div key={s.label} style={{background:s.bg, borderRadius:'1rem', padding:'1.25rem', textAlign:'center', border:`1px solid ${s.color}22`}}>
              <div style={{fontSize:'2.5rem', fontWeight:'900', color:s.color, lineHeight:1}}>{s.value}</div>
              <div style={{fontSize:'0.8rem', color:'#64748b', fontWeight:'500', marginTop:'6px'}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Bookings table */}
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)'}}>
          <div style={{padding:'1.25rem 1.5rem', borderBottom:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <h2 style={{fontSize:'1rem', fontWeight:'700', color:'#1e293b'}}>My Bookings</h2>
            <button onClick={() => router.get('/search')}
              style={{padding:'6px 14px', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontSize:'0.8rem', fontWeight:'600'}}>
              + New booking
            </button>
          </div>

          {bookings.length === 0 ? (
            <div style={{textAlign:'center', padding:'3rem', color:'#94a3b8'}}>
              <div style={{fontSize:'3rem', marginBottom:'1rem'}}>✈</div>
              <div style={{fontSize:'1rem', fontWeight:'600', color:'#64748b', marginBottom:'8px'}}>No bookings yet</div>
              <button onClick={() => router.get('/search')}
                style={{padding:'0.75rem 1.5rem', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600'}}>
                Book your first flight
              </button>
            </div>
          ) : (
            <div style={{overflowX:'auto'}}>
              <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
                <thead style={{background:'#f8fafc'}}>
                  <tr>
                    {['PNR','Flight','Route','Date','Class','Seat','Total','Status','Actions'].map(h => (
                      <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0', whiteSpace:'nowrap'}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id} style={{borderBottom:'1px solid #f1f5f9', transition:'background 0.1s'}}
                      onMouseEnter={e => e.currentTarget.style.background='#f8fafc'}
                      onMouseLeave={e => e.currentTarget.style.background='white'}>
                      <td style={{padding:'0.875rem 1rem', fontFamily:'monospace', fontWeight:'700', color:'#2563eb', fontSize:'0.8rem'}}>{b.pnr}</td>
                      <td style={{padding:'0.875rem 1rem', fontWeight:'600', color:'#1e293b'}}>{b.flight}</td>
                      <td style={{padding:'0.875rem 1rem', color:'#475569', whiteSpace:'nowrap'}}>{b.origin} → {b.dest}</td>
                      <td style={{padding:'0.875rem 1rem', color:'#475569', fontSize:'0.8rem', whiteSpace:'nowrap'}}>{b.departure}</td>
                      <td style={{padding:'0.875rem 1rem'}}><StatusBadge status={b.class}/></td>
                      <td style={{padding:'0.875rem 1rem'}}>
                        <span style={{background:'#f1f5f9', padding:'2px 8px', borderRadius:'6px', fontSize:'0.8rem', fontWeight:'600', color:'#475569'}}>{b.seat ?? '—'}</span>
                      </td>
                      <td style={{padding:'0.875rem 1rem', fontWeight:'700', color:'#059669'}}>${Number(b.total).toFixed(2)}</td>
                      <td style={{padding:'0.875rem 1rem'}}><StatusBadge status={b.status}/></td>
                      <td style={{padding:'0.875rem 1rem'}}>
                        <div style={{display:'flex', gap:'6px'}}>
                          {b.checked_in && (
                            <button onClick={() => router.get('/checkin/boarding-pass', {pnr: b.pnr})}
                              style={{padding:'4px 10px', background:'#eff6ff', color:'#2563eb', border:'1px solid #bfdbfe', borderRadius:'6px', cursor:'pointer', fontSize:'0.75rem', fontWeight:'600', whiteSpace:'nowrap'}}>
                              🎫 Pass
                            </button>
                          )}
                          {!b.checked_in && b.status === 'confirmed' && (
                            <button onClick={() => router.get('/checkin')}
                              style={{padding:'4px 10px', background:'#f0fdf4', color:'#059669', border:'1px solid #bbf7d0', borderRadius:'6px', cursor:'pointer', fontSize:'0.75rem', fontWeight:'600', whiteSpace:'nowrap'}}>
                              ✓ Check-in
                            </button>
                          )}
                          {b.status !== 'cancelled' && !b.checked_in && (
                            <button onClick={() => cancel(b.pnr)}
                              style={{padding:'4px 10px', background:'#fef2f2', color:'#dc2626', border:'1px solid #fecaca', borderRadius:'6px', cursor:'pointer', fontSize:'0.75rem', fontWeight:'600'}}>
                              ✕
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
