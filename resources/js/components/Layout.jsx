import { Link, usePage, router } from '@inertiajs/react';

const navItems = [
  { href:'/search',     label:'Book Flight', icon:'M12 19l9 2-9-18-9 18 9-2zm0 0v-8' },
  { href:'/',           label:'Dashboard',   icon:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { href:'/flights',    label:'Flights',     icon:'M12 19l9 2-9-18-9 18 9-2zm0 0v-8' },
  { href:'/checkin',    label:'Check-In',    icon:'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { href:'/bookings',   label:'Bookings',    icon:'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z' },
  { href:'/my-trips',   label:'My Trips',    icon:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  { href:'/analytics',  label:'Analytics',   icon:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { href:'/forecasting',label:'Forecasting', icon:'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
  { href:'/routes',     label:'Routes',      icon:'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
  { href:'/live',       label:'Live Flights', icon:'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { href:'/dsa',        label:'DSA Demo',    icon:'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4' },
  { href:'/admin',      label:'Admin',       icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
];

export default function Layout({ children }) {
  const { url } = usePage();
  const isFullPage = url.startsWith('/booking') || url.startsWith('/search') ||
                     url.startsWith('/checkin') || url.startsWith('/my-trips') ||
                     url.startsWith('/login')   || url.startsWith('/register');
  if (isFullPage) return <>{children}</>;
  return (
    <div style={{display:'flex', height:'100vh', overflow:'hidden', background:'#f8fafc'}}>
      <aside style={{width:'220px', background:'white', borderRight:'1px solid #e2e8f0', display:'flex', flexDirection:'column', flexShrink:0}}>
        <div style={{padding:'1.25rem', borderBottom:'1px solid #f1f5f9', cursor:'pointer'}} onClick={() => router.get('/search')}>
          <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
            <div style={{width:'34px', height:'34px', background:'linear-gradient(135deg, #2563eb, #7c3aed)', borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'16px'}}>✈</div>
            <div>
              <div style={{fontSize:'15px', fontWeight:'700', color:'#1e293b'}}>SkyJet</div>
              <div style={{fontSize:'11px', color:'#94a3b8'}}>Analytics System</div>
            </div>
          </div>
        </div>
        <nav style={{flex:1, padding:'0.75rem', overflowY:'auto'}}>
          <div style={{fontSize:'10px', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.08em', padding:'0.5rem 0.75rem', marginTop:'0.25rem'}}>Main</div>
          {navItems.slice(0,6).map(item => <NavLink key={item.href} item={item} active={url===item.href}/>)}
          <div style={{fontSize:'10px', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.08em', padding:'0.5rem 0.75rem', marginTop:'0.5rem'}}>Analytics</div>
          {navItems.slice(6,9).map(item => <NavLink key={item.href} item={item} active={url===item.href}/>)}
          <div style={{fontSize:'10px', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.08em', padding:'0.5rem 0.75rem', marginTop:'0.5rem'}}>System</div>
          {navItems.slice(9).map(item => <NavLink key={item.href} item={item} active={url===item.href||url.startsWith('/admin')}/>)}
        </nav>
        <div style={{padding:'1rem', borderTop:'1px solid #f1f5f9'}}>
          <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'8px'}}>
            <div style={{width:'32px', height:'32px', borderRadius:'50%', background:'linear-gradient(135deg, #2563eb, #7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px', fontWeight:'700', color:'white'}}>AK</div>
            <div><div style={{fontSize:'12px', fontWeight:'600', color:'#1e293b'}}>Aziz Karimov</div><div style={{fontSize:'11px', color:'#94a3b8'}}>Data Analyst</div></div>
          </div>
          <button onClick={() => router.post('/logout')} style={{width:'100%', padding:'6px', borderRadius:'6px', border:'1px solid #e2e8f0', background:'white', color:'#64748b', fontSize:'12px', cursor:'pointer'}}>Sign out</button>
        </div>
      </aside>
      <div style={{flex:1, display:'flex', flexDirection:'column', overflow:'hidden'}}>
        <header style={{background:'white', borderBottom:'1px solid #e2e8f0', padding:'0.875rem 1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0}}>
          <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
            <button onClick={() => window.history.back()} style={{width:'30px', height:'30px', borderRadius:'7px', border:'1px solid #e2e8f0', background:'white', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'#64748b', fontSize:'15px'}}>←</button>
            <h1 style={{fontSize:'15px', fontWeight:'700', color:'#1e293b'}}>{navItems.find(n=>n.href===url||url.startsWith(n.href+'/') && n.href!=='/')?.label??'SkyJet'}</h1>
          </div>
          <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
            <span style={{background:'#f0fdf4', color:'#16a34a', padding:'3px 10px', borderRadius:'9999px', fontSize:'11px', fontWeight:'600'}}>● Live</span>
            <span style={{fontSize:'13px', color:'#64748b'}}>{new Date().toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</span>
          </div>
        </header>
        <main style={{flex:1, overflow:'auto', padding:'1.5rem'}}>{children}</main>
      </div>
    </div>
  );
}
function NavLink({item, active}) {
  return (
    <Link href={item.href} style={{display:'flex', alignItems:'center', gap:'10px', padding:'0.5rem 0.75rem', borderRadius:'0.5rem', fontSize:'13px', textDecoration:'none', transition:'all 0.15s', marginBottom:'2px',
      background: active?'#eff6ff':'transparent', color: active?'#2563eb':'#64748b', fontWeight: active?'600':'400', borderRight: active?'2px solid #2563eb':'2px solid transparent',
    }}>
      <svg style={{width:'16px', height:'16px', flexShrink:0}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon}/>
      </svg>
      {item.label}
    </Link>
  );
}
