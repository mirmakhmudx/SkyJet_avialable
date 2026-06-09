import { router } from '@inertiajs/react';
import { useState, useCallback } from 'react';

export default function EditFlight({ flight, airports, aircraft }) {
  const [form, setForm] = useState({
    economy_price:  flight.economy_price,
    business_price: flight.business_price,
    first_price:    flight.first_price ?? '',
    gate:           flight.gate ?? '',
    terminal:       flight.terminal ?? '',
    status:         flight.status,
    delay_minutes:  0,
  });
  const [errors, setErrors] = useState({});

  const handleChange = useCallback((field) => (e) => {
    const val = e.target.value;
    setForm(prev => ({...prev, [field]: val}));
    setErrors(prev => ({...prev, [field]: undefined}));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    router.put(`/admin/flights/${flight.id}`, form, {
      onError: (e) => setErrors(e),
    });
  };

  const labelStyle = {fontSize:'0.75rem', fontWeight:'600', color:'#64748b', display:'block', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.04em'};
  const inputStyle = (field) => ({width:'100%', padding:'0.75rem', borderRadius:'0.6rem', border: errors[field]?'1.5px solid #ef4444':'1.5px solid #e2e8f0', fontSize:'0.875rem', outline:'none', background: errors[field]?'#fef2f2':'#f8fafc', boxSizing:'border-box'});

  return (
    <div style={{maxWidth:'700px'}}>
      <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'1.5rem'}}>
        <button onClick={() => router.get('/admin')}
          style={{width:'34px', height:'34px', borderRadius:'8px', border:'1px solid #e2e8f0', background:'white', cursor:'pointer', fontSize:'16px', display:'flex', alignItems:'center', justifyContent:'center', color:'#64748b'}}>←</button>
        <h1 style={{fontSize:'1.25rem', fontWeight:'800', color:'#1e293b'}}>Edit flight — {flight.flight_number}</h1>
      </div>

      <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'2rem'}}>
        <form onSubmit={submit}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'}}>

            <div>
              <label style={labelStyle}>Economy price ($)</label>
              <input type="number" value={form.economy_price} onChange={handleChange('economy_price')} style={inputStyle('economy_price')}/>
              {errors.economy_price && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.economy_price}</span>}
            </div>

            <div>
              <label style={labelStyle}>Business price ($)</label>
              <input type="number" value={form.business_price} onChange={handleChange('business_price')} style={inputStyle('business_price')}/>
              {errors.business_price && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.business_price}</span>}
            </div>

            <div>
              <label style={labelStyle}>First class price ($)</label>
              <input type="number" value={form.first_price} onChange={handleChange('first_price')} style={inputStyle('first_price')}/>
            </div>

            <div>
              <label style={labelStyle}>Status</label>
              <select value={form.status} onChange={handleChange('status')} style={inputStyle('status')}>
                {['scheduled','boarding','departed','arrived','delayed','cancelled'].map(s=>(
                  <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={labelStyle}>Gate</label>
              <input value={form.gate} onChange={handleChange('gate')} placeholder="A1" style={inputStyle('gate')}/>
            </div>

            <div>
              <label style={labelStyle}>Terminal</label>
              <input value={form.terminal} onChange={handleChange('terminal')} placeholder="1" style={inputStyle('terminal')}/>
            </div>

            <div style={{gridColumn:'span 2'}}>
              <label style={labelStyle}>Delay minutes</label>
              <input type="number" value={form.delay_minutes} onChange={handleChange('delay_minutes')} placeholder="0" style={inputStyle('delay_minutes')}/>
            </div>
          </div>

          <div style={{display:'flex', gap:'1rem'}}>
            <button type="submit"
              style={{flex:1, padding:'0.875rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'1rem', fontWeight:'700', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', boxShadow:'0 4px 15px rgba(37,99,235,0.3)'}}>
              💾 Save changes
            </button>
            <button type="button" onClick={() => router.get('/admin')}
              style={{padding:'0.875rem 1.5rem', borderRadius:'0.75rem', border:'1.5px solid #e2e8f0', cursor:'pointer', fontSize:'0.9rem', fontWeight:'600', background:'white', color:'#475569'}}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
