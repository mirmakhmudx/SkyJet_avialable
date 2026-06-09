import { router } from '@inertiajs/react';
import { useState, useCallback } from 'react';

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: ''
  });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = useCallback((field) => (e) => {
    const val = e.target.value;
    setForm(prev => ({ ...prev, [field]: val }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    router.post('/register', form, {
      onError:  (e) => { setErrors(e); setLoading(false); },
      onFinish: () => setLoading(false),
    });
  };

  const inputStyle = (field) => ({
    width:'100%', padding:'0.875rem', borderRadius:'0.75rem',
    border: errors[field] ? '1.5px solid #ef4444' : '1.5px solid #e2e8f0',
    fontSize:'0.9rem', outline:'none',
    background: errors[field] ? '#fef2f2' : '#f8fafc',
    boxSizing:'border-box', transition:'border-color 0.15s',
  });

  const labelStyle = {
    fontSize:'0.75rem', fontWeight:'600', color:'#64748b',
    display:'block', marginBottom:'6px',
    textTransform:'uppercase', letterSpacing:'0.05em',
  };

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem'}}>
      <div style={{width:'100%', maxWidth:'420px'}}>

        <div style={{textAlign:'center', marginBottom:'2rem'}}>
          <div style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', marginBottom:'8px', cursor:'pointer'}} onClick={() => router.get('/')}>
            <div style={{width:'42px', height:'42px', background:'linear-gradient(135deg, #2563eb, #7c3aed)', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px'}}>✈</div>
            <span style={{fontSize:'2rem', fontWeight:'800', color:'white'}}>SkyJet</span>
          </div>
          <p style={{color:'#94a3b8'}}>Create your account</p>
        </div>

        <div style={{background:'white', borderRadius:'1.5rem', padding:'2rem', boxShadow:'0 25px 60px rgba(0,0,0,0.4)'}}>
          <form onSubmit={submit}>

            <div style={{marginBottom:'1rem'}}>
              <label style={labelStyle}>Full name</label>
              <input value={form.name} onChange={handleChange('name')} placeholder="John Doe" style={inputStyle('name')}/>
              {errors.name && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.name}</span>}
            </div>

            <div style={{marginBottom:'1rem'}}>
              <label style={labelStyle}>Email</label>
              <input type="email" value={form.email} onChange={handleChange('email')} placeholder="you@example.com" style={inputStyle('email')}/>
              {errors.email && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.email}</span>}
            </div>

            <div style={{marginBottom:'1rem'}}>
              <label style={labelStyle}>Password</label>
              <input type="password" value={form.password} onChange={handleChange('password')} placeholder="Min 8 characters" style={inputStyle('password')}/>
              {errors.password && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.password}</span>}
            </div>

            <div style={{marginBottom:'1.5rem'}}>
              <label style={labelStyle}>Confirm password</label>
              <input type="password" value={form.password_confirmation} onChange={handleChange('password_confirmation')} placeholder="Repeat password" style={inputStyle('password_confirmation')}/>
              {errors.password_confirmation && <span style={{fontSize:'0.75rem', color:'#ef4444'}}>{errors.password_confirmation}</span>}
            </div>

            <button type="submit" disabled={loading}
              style={{width:'100%', padding:'0.875rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'1rem', fontWeight:'700', background:'linear-gradient(135deg, #2563eb, #7c3aed)', color:'white', boxShadow:'0 4px 15px rgba(37,99,235,0.4)'}}>
              {loading ? 'Creating...' : 'Create account →'}
            </button>
          </form>

          <div style={{textAlign:'center', marginTop:'1.5rem', fontSize:'0.875rem', color:'#64748b'}}>
            Already have an account?{' '}
            <span style={{color:'#2563eb', fontWeight:'600', cursor:'pointer'}} onClick={() => router.get('/login')}>Sign in</span>
          </div>
        </div>
      </div>
    </div>
  );
}
