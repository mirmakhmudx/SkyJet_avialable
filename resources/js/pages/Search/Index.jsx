import { router } from '@inertiajs/react';
import { useState } from 'react';

export default function SearchIndex({ airports }) {
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({
    from: '', to: '', date: today, return_date: '',
    passengers: 1, class: 'economy', trip_type: 'one_way'
  });

  const set = (k, v) => setForm(p => ({...p, [k]: v}));

  const submit = () => {
    if (!form.from || !form.to || !form.date) return;
    router.get('/search/results', form);
  };

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'2rem'}}>

      {/* Logo */}
      <div style={{textAlign:'center', marginBottom:'2.5rem'}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'12px', marginBottom:'8px'}}>
          <div style={{width:'48px', height:'48px', background:'linear-gradient(135deg, #2563eb, #7c3aed)', borderRadius:'14px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px'}}>✈️</div>
          <span style={{fontSize:'2.5rem', fontWeight:'800', color:'white', letterSpacing:'-0.02em'}}>SkyJet</span>
        </div>
        <p style={{color:'#94a3b8', fontSize:'1rem'}}>Find and book flights worldwide</p>
      </div>

      {/* Search box */}
      <div style={{background:'white', borderRadius:'1.5rem', padding:'2rem', width:'100%', maxWidth:'800px', boxShadow:'0 25px 60px rgba(0,0,0,0.4)'}}>

        {/* Trip type */}
        <div style={{display:'flex', gap:'0.5rem', marginBottom:'1.5rem'}}>
          {['one_way','round_trip'].map(t => (
            <button key={t} onClick={() => set('trip_type', t)}
              style={{padding:'0.5rem 1.25rem', borderRadius:'9999px', border:'none', cursor:'pointer', fontSize:'0.875rem', fontWeight:'600', transition:'all 0.2s',
                background: form.trip_type === t ? '#2563eb' : '#f1f5f9',
                color: form.trip_type === t ? 'white' : '#64748b'
              }}>
              {t === 'one_way' ? '→ One way' : '⇄ Round trip'}
            </button>
          ))}
        </div>

        {/* Main fields */}
        <div style={{display:'grid', gridTemplateColumns: form.trip_type === 'round_trip' ? '1fr 1fr 1fr 1fr' : '1fr 1fr 1fr', gap:'1rem', marginBottom:'1rem'}}>
          <div>
            <label style={{fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.05em'}}>From</label>
            <select value={form.from} onChange={e => set('from', e.target.value)}
              style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', fontSize:'0.9rem', fontWeight:'500', background:'#f8fafc', outline:'none', cursor:'pointer'}}>
              <option value="">Select origin</option>
              {airports.map(a => <option key={a.id} value={a.code}>{a.code} — {a.city}</option>)}
            </select>
          </div>

          <div>
            <label style={{fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.05em'}}>To</label>
            <select value={form.to} onChange={e => set('to', e.target.value)}
              style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', fontSize:'0.9rem', fontWeight:'500', background:'#f8fafc', outline:'none', cursor:'pointer'}}>
              <option value="">Select destination</option>
              {airports.filter(a => a.code !== form.from).map(a => <option key={a.id} value={a.code}>{a.code} — {a.city}</option>)}
            </select>
          </div>

          <div>
            <label style={{fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.05em'}}>Departure</label>
            <input type="date" value={form.date} min={today} onChange={e => set('date', e.target.value)}
              style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', fontSize:'0.9rem', background:'#f8fafc', outline:'none'}}/>
          </div>

          {form.trip_type === 'round_trip' && (
            <div>
              <label style={{fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.05em'}}>Return</label>
              <input type="date" value={form.return_date} min={form.date} onChange={e => set('return_date', e.target.value)}
                style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', fontSize:'0.9rem', background:'#f8fafc', outline:'none'}}/>
            </div>
          )}
        </div>

        {/* Passengers + class + button */}
        <div style={{display:'flex', gap:'1rem', alignItems:'flex-end'}}>
          <div style={{flex:1}}>
            <label style={{fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.05em'}}>Passengers</label>
            <select value={form.passengers} onChange={e => set('passengers', e.target.value)}
              style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', fontSize:'0.9rem', background:'#f8fafc', outline:'none', cursor:'pointer'}}>
              {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} passenger{n>1?'s':''}</option>)}
            </select>
          </div>

          <div style={{flex:1}}>
            <label style={{fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.05em'}}>Class</label>
            <select value={form.class} onChange={e => set('class', e.target.value)}
              style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', fontSize:'0.9rem', background:'#f8fafc', outline:'none', cursor:'pointer'}}>
              <option value="economy">Economy</option>
              <option value="business">Business</option>
              <option value="first">First Class</option>
            </select>
          </div>

          <button onClick={submit}
            style={{flex:2, padding:'0.875rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'1rem', fontWeight:'700', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', boxShadow:'0 4px 15px rgba(37,99,235,0.4)', transition:'all 0.2s'}}>
            🔍 Search Flights
          </button>
        </div>
      </div>

      {/* Popular routes */}
      <div style={{marginTop:'2rem', display:'flex', gap:'0.75rem', flexWrap:'wrap', justifyContent:'center'}}>
        {[['TAS','DXB'],['TAS','LHR'],['JFK','LHR'],['DXB','SIN'],['LHR','NRT']].map(([f,t]) => (
          <button key={f+t} onClick={() => { set('from',f); set('to',t); }}
            style={{background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)', color:'white', padding:'0.5rem 1rem', borderRadius:'9999px', fontSize:'0.8rem', cursor:'pointer', backdropFilter:'blur(10px)', transition:'all 0.2s'}}>
            ✈ {f} → {t}
          </button>
        ))}
      </div>
    </div>
  );
}
