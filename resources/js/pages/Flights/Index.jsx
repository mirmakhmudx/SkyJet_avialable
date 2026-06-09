import { router } from '@inertiajs/react';
import { useState } from 'react';
import StatusBadge from '../../components/StatusBadge';

export default function FlightsIndex({flights, filters}) {
  const [search, setSearch] = useState(filters.search ?? '');
  const [status, setStatus] = useState(filters.status ?? '');
  const go = p => router.get('/flights', {...filters, ...p}, {preserveScroll: true, replace: true});

  return (
    <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>

      {/* Filters */}
      <div style={{display:'flex', gap:'0.75rem', alignItems:'center', flexWrap:'wrap'}}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && go({search})}
          className="input"
          style={{width:'220px'}}
          placeholder="🔍  Search flight or route..."
        />
        <select
          value={status}
          onChange={e => { setStatus(e.target.value); go({status: e.target.value}); }}
          className="select"
        >
          <option value="">All statuses</option>
          {['scheduled','boarding','departed','arrived','delayed','cancelled'].map(s => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>
          ))}
        </select>
        <button onClick={() => go({search})} className="btn btn-primary">Search</button>
        <button onClick={() => { setSearch(''); setStatus(''); go({search:'', status:'', date:''}); }} className="btn btn-secondary">Clear</button>
        <span style={{marginLeft:'auto', fontSize:'0.875rem', color:'#64748b', fontWeight:'500'}}>{flights.total} flights</span>
      </div>

      {/* Table */}
      <div className="card" style={{padding:0, overflow:'hidden'}}>
        <table style={{width:'100%', fontSize:'0.875rem', borderCollapse:'collapse'}}>
          <thead style={{background:'#f8fafc', borderBottom:'1px solid #e2e8f0'}}>
            <tr>
              {['Flight','Origin','Destination','Departure','Arrival','Aircraft','Gate','Price','Status'].map(h => (
                <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'600', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {flights.data?.map(f => (
              <tr key={f.id} className="table-row" style={{cursor:'pointer'}} onClick={() => router.get(`/flights/${f.id}`)}>
                <td style={{padding:"0.875rem 1rem",fontWeight:"700",color:"#2563eb",cursor:"pointer"}} onClick={()=>router.get(`/flights/${f.id}`)}>{f.number}</td>
                <td style={{padding:'0.875rem 1rem'}}>
                  <span style={{fontWeight:'600', color:'#1e293b'}}>{f.origin}</span>
                  <span style={{color:'#94a3b8', fontSize:'0.75rem', marginLeft:'4px'}}>{f.origin_city}</span>
                </td>
                <td style={{padding:'0.875rem 1rem'}}>
                  <span style={{fontWeight:'600', color:'#1e293b'}}>{f.destination}</span>
                  <span style={{color:'#94a3b8', fontSize:'0.75rem', marginLeft:'4px'}}>{f.dest_city}</span>
                </td>
                <td style={{padding:'0.875rem 1rem', color:'#475569'}}>{f.departure}</td>
                <td style={{padding:'0.875rem 1rem', color:'#475569'}}>{f.arrival}</td>
                <td style={{padding:'0.875rem 1rem', color:'#64748b', fontSize:'0.8rem'}}>{f.aircraft}</td>
                <td style={{padding:'0.875rem 1rem'}}>
                  <span style={{background:'#f1f5f9', padding:'2px 8px', borderRadius:'6px', fontSize:'0.8rem', fontWeight:'600', color:'#475569'}}>{f.gate}</span>
                </td>
                <td style={{padding:'0.875rem 1rem', fontWeight:'700', color:'#059669'}}>${f.economy_price}</td>
                <td style={{padding:'0.875rem 1rem'}}><StatusBadge status={f.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'0.875rem', color:'#64748b'}}>
        <span>Page <strong>{flights.current_page}</strong> of <strong>{flights.last_page}</strong></span>
        <div style={{display:'flex', gap:'0.5rem'}}>
          {flights.prev_page_url && <button onClick={() => router.get(flights.prev_page_url)} className="btn btn-secondary">← Prev</button>}
          {flights.next_page_url && <button onClick={() => router.get(flights.next_page_url)} className="btn btn-secondary">Next →</button>}
        </div>
      </div>
    </div>
  );
}
