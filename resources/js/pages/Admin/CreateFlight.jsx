import { router } from '@inertiajs/react';
import { useState, useCallback } from 'react';

export default function CreateFlight({ airports, aircraft }) {
  const [form, setForm] = useState({
    flight_number:'', origin_id:'', destination_id:'', aircraft_id:'',
    departure_at:'', economy_price:'', business_price:'', first_price:'',
    gate:'A1', terminal:'1',
  });
  const [errors, setErrors] = useState({});

  const handleChange = useCallback((field) => (e) => {
    const val = e.target.value;
    setForm(prev => ({...prev, [field]: val}));
    setErrors(prev => ({...prev, [field]: undefined}));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    router.post('/admin/flights', form, {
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
        <h1 style={{fontSize:'1.25rem', fontWeight:'800', color:'#1e293b'}}>Add new flight</h1>
      </div>

      <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'2rem'}}>
        <form onSubmit={submit}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'}}>

            <div style={{gridColumn:'span 2'}}>
              <label style={labelStyle}>Flight number</label>
              <input value={form.flight_number} onChange={handleChange('flight_number')} placeholder="SK999" style={inputStyle('flight_number')}/>
              {errors.flight_number && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.flight_number}</span>}
            </div>

            <div>
              <label style={labelStyle}>Origin airport</label>
              <select value={form.origin_id} onChange={handleChange('origin_id')} style={inputStyle('origin_id')}>
                <option value="">Select origin</option>
                {airports.map(a=><option key={a.id} value={a.id}>{a.code} — {a.city}</option>)}
              </select>
              {errors.origin_id && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.origin_id}</span>}
            </div>

            <div>
              <label style={labelStyle}>Destination airport</label>
              <select value={form.destination_id} onChange={handleChange('destination_id')} style={inputStyle('destination_id')}>
                <option value="">Select destination</option>
                {airports.filter(a=>a.id!=form.origin_id).map(a=><option key={a.id} value={a.id}>{a.code} — {a.city}</option>)}
              </select>
              {errors.destination_id && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.destination_id}</span>}
            </div>

            <div style={{gridColumn:'span 2'}}>
              <label style={labelStyle}>Aircraft</label>
              <select value={form.aircraft_id} onChange={handleChange('aircraft_id')} style={inputStyle('aircraft_id')}>
                <option value="">Select aircraft</option>
                {aircraft.map(a=><option key={a.id} value={a.id}>{a.registration} — {a.model} ({a.total_seats} seats)</option>)}
              </select>
              {errors.aircraft_id && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.aircraft_id}</span>}
            </div>

            <div style={{gridColumn:'span 2'}}>
              <label style={labelStyle}>Departure date & time</label>
              <input type="datetime-local" value={form.departure_at} onChange={handleChange('departure_at')} style={inputStyle('departure_at')}/>
              {errors.departure_at && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.departure_at}</span>}
            </div>

            <div>
              <label style={labelStyle}>Economy price ($)</label>
              <input type="number" value={form.economy_price} onChange={handleChange('economy_price')} placeholder="199" style={inputStyle('economy_price')}/>
              {errors.economy_price && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.economy_price}</span>}
            </div>

            <div>
              <label style={labelStyle}>Business price ($)</label>
              <input type="number" value={form.business_price} onChange={handleChange('business_price')} placeholder="599" style={inputStyle('business_price')}/>
              {errors.business_price && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.business_price}</span>}
            </div>

            <div>
              <label style={labelStyle}>First class price ($) <span style={{color:'#94a3b8', fontWeight:'400'}}>(optional)</span></label>
              <input type="number" value={form.first_price} onChange={handleChange('first_price')} placeholder="1299" style={inputStyle('first_price')}/>
            </div>

            <div>
              <label style={labelStyle}>Gate</label>
              <input value={form.gate} onChange={handleChange('gate')} placeholder="A1" style={inputStyle('gate')}/>
            </div>

            <div>
              <label style={labelStyle}>Terminal</label>
              <input value={form.terminal} onChange={handleChange('terminal')} placeholder="1" style={inputStyle('terminal')}/>
            </div>
          </div>

          <div style={{display:'flex', gap:'1rem', marginTop:'0.5rem'}}>
            <button type="submit"
              style={{flex:1, padding:'0.875rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'1rem', fontWeight:'700', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', boxShadow:'0 4px 15px rgba(37,99,235,0.3)'}}>
              ✈ Create flight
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
