import { router } from '@inertiajs/react';
import HomeButton from '@/components/HomeButton';
import { useState, useCallback } from 'react';

const inputStyle = (hasError) => ({
  width:'100%', padding:'0.75rem', borderRadius:'0.6rem',
  fontSize:'0.9rem', outline:'none', transition:'border-color 0.15s',
  border: hasError ? '1.5px solid #ef4444' : '1.5px solid #e2e8f0',
  background: hasError ? '#fef2f2' : '#f8fafc',
  boxSizing:'border-box',
});

const labelStyle = {
  fontSize:'0.75rem', fontWeight:'600', color:'#64748b',
  display:'block', marginBottom:'6px',
  textTransform:'uppercase', letterSpacing:'0.04em',
};

export default function PassengerDetails({ flight }) {
  const [form, setForm] = useState({
    first_name:'', last_name:'', email:'', phone:'',
    passport:'', date_of_birth:'', nationality:'',
  });
  const [errors, setErrors] = useState({});

  const handleChange = useCallback((field) => (e) => {
    const val = e.target.value;
    setForm(prev => ({ ...prev, [field]: val }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const validate = () => {
    const e = {};
    if (!form.first_name.trim()) e.first_name = 'Required';
    if (!form.last_name.trim())  e.last_name  = 'Required';
    if (!form.email.trim())      e.email      = 'Required';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    router.post('/booking/confirm', {
      flight_id: flight.id,
      seat:      flight.seat,
      class:     flight.class,
      ...form,
    });
  };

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
                background: i===2 ? '#2563eb' : i<2 ? '#10b981' : '#e2e8f0',
                color: i<=2 ? 'white' : '#94a3b8'}}>
                {i<2 ? '✓' : i+1}
              </div>
              <span style={{fontSize:'0.8rem', fontWeight:i===2?'600':'400', color:i===2?'#1e293b':'#94a3b8'}}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{maxWidth:'900px', margin:'0 auto', padding:'2rem', display:'grid', gridTemplateColumns:'1fr 300px', gap:'1.5rem'}}>

        {/* Form */}
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'2rem'}}>
          <h2 style={{fontSize:'1.1rem', fontWeight:'700', color:'#1e293b', marginBottom:'1.5rem'}}>Passenger information</h2>

          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>

            <div>
              <label style={labelStyle}>First name <span style={{color:'#ef4444'}}>*</span></label>
              <input value={form.first_name} onChange={handleChange('first_name')} style={inputStyle(errors.first_name)} placeholder="John"/>
              {errors.first_name && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.first_name}</span>}
            </div>

            <div>
              <label style={labelStyle}>Last name <span style={{color:'#ef4444'}}>*</span></label>
              <input value={form.last_name} onChange={handleChange('last_name')} style={inputStyle(errors.last_name)} placeholder="Doe"/>
              {errors.last_name && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.last_name}</span>}
            </div>

            <div style={{gridColumn:'span 2'}}>
              <label style={labelStyle}>Email address <span style={{color:'#ef4444'}}>*</span></label>
              <input type="email" value={form.email} onChange={handleChange('email')} style={inputStyle(errors.email)} placeholder="john@example.com"/>
              {errors.email && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.email}</span>}
            </div>

            <div>
              <label style={labelStyle}>Phone number</label>
              <input value={form.phone} onChange={handleChange('phone')} style={inputStyle(false)} placeholder="+998 90 123 45 67"/>
            </div>

            <div>
              <label style={labelStyle}>Passport number</label>
              <input value={form.passport} onChange={handleChange('passport')} style={inputStyle(false)} placeholder="AA1234567"/>
            </div>

            <div>
              <label style={labelStyle}>Date of birth</label>
              <input type="date" value={form.date_of_birth} onChange={handleChange('date_of_birth')} style={inputStyle(false)}/>
            </div>

            <div>
              <label style={labelStyle}>Nationality</label>
              <input value={form.nationality} onChange={handleChange('nationality')} style={inputStyle(false)} placeholder="Uzbek"/>
            </div>

          </div>

          <div style={{marginTop:'1.5rem', padding:'1rem', background:'#f0fdf4', borderRadius:'0.75rem', border:'1px solid #bbf7d0', fontSize:'0.85rem', color:'#15803d', fontWeight:'600'}}>
            ✓ Baggage: {flight.class==='economy'?'23kg':flight.class==='business'?'32kg':'40kg'} included
          </div>
        </div>

        {/* Summary */}
        <div style={{display:'flex', flexDirection:'column', gap:'1rem', position:'sticky', top:'1rem', alignSelf:'start'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
            <div style={{fontSize:'0.7rem', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'0.75rem'}}>Booking summary</div>
            <div style={{fontSize:'1.1rem', fontWeight:'800', color:'#0f172a', marginBottom:'4px'}}>{flight.origin} → {flight.dest}</div>
            <div style={{fontSize:'0.8rem', color:'#64748b', marginBottom:'1rem'}}>{flight.departure}</div>
            {[['Flight',flight.number],['Seat',flight.seat],['Class',flight.class]].map(([k,v]) => (
              <div key={k} style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#475569', marginBottom:'5px'}}>
                <span>{k}</span><span style={{fontWeight:'600', textTransform:'capitalize'}}>{v}</span>
              </div>
            ))}
            <div style={{borderTop:'1px solid #f1f5f9', marginTop:'0.75rem', paddingTop:'0.75rem'}}>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#475569', marginBottom:'4px'}}>
                <span>Fare</span><span>${flight.price}</span>
              </div>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#475569', marginBottom:'6px'}}>
                <span>Taxes 12%</span><span>${(flight.price*0.12).toFixed(2)}</span>
              </div>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'1rem', fontWeight:'800', color:'#059669'}}>
                <span>Total</span><span>${(flight.price*1.12).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button onClick={submit}
            style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'0.95rem', fontWeight:'700',
              background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white',
              boxShadow:'0 4px 15px rgba(37,99,235,0.35)'}}>
            ✓ Confirm booking
          </button>

          <p style={{fontSize:'0.75rem', color:'#94a3b8', textAlign:'center'}}>Free cancellation within 24 hours</p>
        </div>
      </div>
    </div>
  );
}
