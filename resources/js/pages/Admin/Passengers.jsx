import { router } from '@inertiajs/react';
import StatusBadge from '../../components/StatusBadge';

export default function Passengers({ passengers }) {
  return (
    <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <h2 style={{fontSize:'1.1rem', fontWeight:'800', color:'#1e293b'}}>Passengers</h2>
          <p style={{fontSize:'0.8rem', color:'#64748b', marginTop:'2px'}}>{passengers.total} total passengers</p>
        </div>
      </div>

      <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
            <thead style={{background:'#f8fafc'}}>
              <tr>
                {['#','Name','Email','Phone','Nationality','Loyalty','Points','Bookings'].map(h=>(
                  <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0', whiteSpace:'nowrap'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {passengers.data?.map((p,i)=>(
                <tr key={p.id} style={{borderBottom:'1px solid #f1f5f9'}}
                  onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'}
                  onMouseLeave={e=>e.currentTarget.style.background='white'}>
                  <td style={{padding:'0.875rem 1rem', color:'#94a3b8', fontSize:'0.8rem'}}>{(passengers.current_page-1)*20+i+1}</td>
                  <td style={{padding:'0.875rem 1rem'}}>
                    <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                      <div style={{width:'32px', height:'32px', borderRadius:'50%', background:'linear-gradient(135deg, #2563eb, #7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'11px', fontWeight:'700', color:'white', flexShrink:0}}>
                        {p.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()}
                      </div>
                      <span style={{fontWeight:'600', color:'#1e293b'}}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{padding:'0.875rem 1rem', color:'#475569', fontSize:'0.8rem'}}>{p.email}</td>
                  <td style={{padding:'0.875rem 1rem', color:'#64748b', fontSize:'0.8rem'}}>{p.phone??'—'}</td>
                  <td style={{padding:'0.875rem 1rem', color:'#64748b', fontSize:'0.8rem'}}>{p.nationality??'—'}</td>
                  <td style={{padding:'0.875rem 1rem'}}><StatusBadge status={p.loyalty}/></td>
                  <td style={{padding:'0.875rem 1rem', fontWeight:'700', color:'#7c3aed'}}>{p.points?.toLocaleString()}</td>
                  <td style={{padding:'0.875rem 1rem'}}>
                    <span style={{background:'#f1f5f9', padding:'2px 8px', borderRadius:'6px', fontWeight:'700', fontSize:'0.8rem', color:'#475569'}}>{p.bookings}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{padding:'1rem 1.25rem', borderTop:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'0.875rem', color:'#64748b'}}>
          <span>Page {passengers.current_page} of {passengers.last_page}</span>
          <div style={{display:'flex', gap:'0.5rem'}}>
            {passengers.prev_page_url && <button onClick={()=>router.get(passengers.prev_page_url)} style={{padding:'4px 12px', background:'white', border:'1px solid #e2e8f0', borderRadius:'6px', cursor:'pointer', fontSize:'0.8rem'}}>← Prev</button>}
            {passengers.next_page_url && <button onClick={()=>router.get(passengers.next_page_url)} style={{padding:'4px 12px', background:'white', border:'1px solid #e2e8f0', borderRadius:'6px', cursor:'pointer', fontSize:'0.8rem'}}>Next →</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
