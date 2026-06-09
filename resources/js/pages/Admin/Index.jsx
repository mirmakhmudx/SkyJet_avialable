import { router } from '@inertiajs/react';
import { useState, useCallback } from 'react';
import StatusBadge from '../../components/StatusBadge';

export default function AdminIndex({ stats, flights, filters }) {
  const [search, setSearch] = useState(filters?.search || '');
  const [status, setStatus] = useState(filters?.status || '');
  const [reportType, setReportType] = useState('monthly');
  const [reportDate, setReportDate] = useState(new Date().toISOString().slice(0,7));

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    router.get('/admin', { search, status }, { preserveState: true });
  }, [search, status]);

  const handleClear = () => {
    setSearch(''); setStatus('');
    router.get('/admin', {}, { preserveState: true });
  };

  const downloadReport = () => {
    const dateParam = reportType === 'yearly' ? reportDate.slice(0,4)
      : reportType === 'daily' ? reportDate : reportDate.slice(0,7);
    window.open(`/reports/generate?type=${reportType}&date=${dateParam}`, '_blank');
  };

  const deleteFlight = (id) => {
    if (!confirm('Delete this flight?')) return;
    router.delete(`/admin/flights/${id}`);
  };

  return (
    <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>

      {/* Stats */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem'}}>
        {[
          {label:'Total flights',  value:stats.total_flights,                          color:'#2563eb', bg:'#eff6ff'},
          {label:'Total bookings', value:stats.total_bookings,                         color:'#7c3aed', bg:'#f5f3ff'},
          {label:'Revenue',        value:`$${(stats.total_revenue/1000).toFixed(0)}K`, color:'#059669', bg:'#f0fdf4'},
          {label:'Cancelled',      value:stats.cancelled,                              color:'#dc2626', bg:'#fef2f2'},
        ].map(s=>(
          <div key={s.label} style={{background:s.bg, borderRadius:'1rem', border:`1px solid ${s.color}22`, padding:'1.25rem'}}>
            <div style={{fontSize:'0.75rem', color:'#64748b', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:'6px'}}>{s.label}</div>
            <div style={{fontSize:'2rem', fontWeight:'900', color:s.color}}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Search bar */}
      <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
        <form onSubmit={handleSearch} style={{display:'flex', gap:'0.75rem', alignItems:'center', flexWrap:'wrap'}}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search flight number or route (e.g. SK101, TAS, LHR)..."
            style={{flex:1, minWidth:'200px', padding:'0.625rem 0.875rem', borderRadius:'0.6rem', border:'1.5px solid #e2e8f0', fontSize:'0.875rem', outline:'none', background:'#f8fafc'}}
          />
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            style={{padding:'0.625rem 0.875rem', borderRadius:'0.6rem', border:'1.5px solid #e2e8f0', fontSize:'0.875rem', outline:'none', background:'#f8fafc', minWidth:'140px'}}>
            <option value="">All statuses</option>
            {['scheduled','boarding','departed','arrived','delayed','cancelled'].map(s=>(
              <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>
            ))}
          </select>
          <button type="submit"
            style={{padding:'0.625rem 1.25rem', background:'linear-gradient(135deg,#2563eb,#7c3aed)', color:'white', border:'none', borderRadius:'0.6rem', cursor:'pointer', fontSize:'0.875rem', fontWeight:'700'}}>
            🔍 Search
          </button>
          {(search || status) && (
            <button type="button" onClick={handleClear}
              style={{padding:'0.625rem 1rem', background:'#f1f5f9', color:'#64748b', border:'1px solid #e2e8f0', borderRadius:'0.6rem', cursor:'pointer', fontSize:'0.875rem', fontWeight:'600'}}>
              ✕ Clear
            </button>
          )}
        </form>
        {(filters?.search || filters?.status) && (
          <div style={{marginTop:'0.75rem', fontSize:'0.8rem', color:'#64748b'}}>
            Found <strong style={{color:'#1e293b'}}>{flights.total}</strong> flights
            {filters.search && <> matching "<strong>{filters.search}</strong>"</>}
            {filters.status && <> with status "<strong>{filters.status}</strong>"</>}
          </div>
        )}
      </div>

      {/* Quick actions + PDF */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
          <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>📊 Generate PDF report</h3>
          <div style={{display:'flex', gap:'0.75rem', marginBottom:'0.75rem'}}>
            <select value={reportType} onChange={e=>setReportType(e.target.value)}
              style={{flex:1, padding:'0.5rem 0.75rem', borderRadius:'0.5rem', border:'1.5px solid #e2e8f0', fontSize:'0.875rem', background:'#f8fafc', outline:'none'}}>
              <option value="daily">Daily</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
            <input
              type={reportType==='daily'?'date':reportType==='yearly'?'number':'month'}
              value={reportDate}
              onChange={e=>setReportDate(e.target.value)}
              style={{flex:1, padding:'0.5rem 0.75rem', borderRadius:'0.5rem', border:'1.5px solid #e2e8f0', fontSize:'0.875rem', background:'#f8fafc', outline:'none'}}/>
          </div>
          <button onClick={downloadReport}
            style={{width:'100%', padding:'0.75rem', borderRadius:'0.75rem', border:'none', cursor:'pointer', fontSize:'0.875rem', fontWeight:'700', background:'linear-gradient(135deg,#2563eb,#7c3aed)', color:'white'}}>
            ⬇️ Download PDF
          </button>
        </div>
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
          <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>⚡ Quick actions</h3>
          <div style={{display:'flex', flexDirection:'column', gap:'0.5rem'}}>
            <button onClick={() => router.get('/admin/flights/create')}
              style={{padding:'0.625rem 1rem', background:'linear-gradient(135deg,#2563eb,#7c3aed)', color:'white', border:'none', borderRadius:'0.6rem', cursor:'pointer', fontSize:'0.875rem', fontWeight:'600', textAlign:'left'}}>
              ✈ Add new flight
            </button>
            <button onClick={() => router.get('/admin/passengers')}
              style={{padding:'0.625rem 1rem', background:'#f5f3ff', color:'#7c3aed', border:'1px solid #ddd6fe', borderRadius:'0.6rem', cursor:'pointer', fontSize:'0.875rem', fontWeight:'600', textAlign:'left'}}>
              👥 View passengers
            </button>
            <button onClick={() => router.get('/graph-comparison')}
              style={{padding:'0.625rem 1rem', background:'#f0fdf4', color:'#059669', border:'1px solid #bbf7d0', borderRadius:'0.6rem', cursor:'pointer', fontSize:'0.875rem', fontWeight:'600', textAlign:'left'}}>
              📊 Graph comparison
            </button>
          </div>
        </div>
      </div>

      {/* Flights table */}
      <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
        <div style={{padding:'1rem 1.25rem', borderBottom:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2 style={{fontSize:'1rem', fontWeight:'700', color:'#1e293b'}}>
            All flights
            <span style={{fontSize:'0.8rem', color:'#94a3b8', fontWeight:'400', marginLeft:'8px'}}>({flights.total} total)</span>
          </h2>
          <button onClick={() => router.get('/admin/flights/create')}
            style={{padding:'0.5rem 1rem', background:'linear-gradient(135deg,#2563eb,#7c3aed)', color:'white', border:'none', borderRadius:'0.6rem', cursor:'pointer', fontSize:'0.875rem', fontWeight:'700'}}>
            + Add flight
          </button>
        </div>

        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
            <thead style={{background:'#f8fafc'}}>
              <tr>
                {['Flight','Route','Departure','Aircraft','Price','Bookings','Status','Actions'].map(h=>(
                  <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0', whiteSpace:'nowrap'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {flights.data?.length === 0 ? (
                <tr><td colSpan={8} style={{padding:'3rem', textAlign:'center', color:'#94a3b8', fontSize:'0.875rem'}}>
                  No flights found. <button onClick={handleClear} style={{color:'#2563eb', background:'none', border:'none', cursor:'pointer', fontWeight:'600'}}>Clear search</button>
                </td></tr>
              ) : flights.data?.map(f=>(
                <tr key={f.id} style={{borderBottom:'1px solid #f1f5f9'}}
                  onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'}
                  onMouseLeave={e=>e.currentTarget.style.background='white'}>
                  <td style={{padding:'0.875rem 1rem', fontWeight:'700', color:'#2563eb'}}>{f.number}</td>
                  <td style={{padding:'0.875rem 1rem', fontWeight:'600', color:'#1e293b'}}>{f.origin} → {f.dest}</td>
                  <td style={{padding:'0.875rem 1rem', color:'#475569', fontSize:'0.8rem', whiteSpace:'nowrap'}}>{f.departure}</td>
                  <td style={{padding:'0.875rem 1rem', color:'#64748b', fontSize:'0.8rem'}}>{f.aircraft}</td>
                  <td style={{padding:'0.875rem 1rem', fontWeight:'700', color:'#059669'}}>${f.economy_price}</td>
                  <td style={{padding:'0.875rem 1rem'}}>
                    <span style={{background:'#f1f5f9', padding:'2px 8px', borderRadius:'6px', fontWeight:'700', fontSize:'0.8rem', color:'#475569'}}>{f.bookings}</span>
                  </td>
                  <td style={{padding:'0.875rem 1rem'}}><StatusBadge status={f.status}/></td>
                  <td style={{padding:'0.875rem 1rem'}}>
                    <div style={{display:'flex', gap:'6px'}}>
                      <button onClick={() => router.get(`/admin/flights/${f.id}/edit`)}
                        style={{padding:'4px 10px', background:'#eff6ff', color:'#2563eb', border:'1px solid #bfdbfe', borderRadius:'6px', cursor:'pointer', fontSize:'0.75rem', fontWeight:'600'}}>
                        ✏️ Edit
                      </button>
                      <button onClick={() => deleteFlight(f.id)}
                        style={{padding:'4px 10px', background:'#fef2f2', color:'#dc2626', border:'1px solid #fecaca', borderRadius:'6px', cursor:'pointer', fontSize:'0.75rem', fontWeight:'600'}}>
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{padding:'1rem 1.25rem', borderTop:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'0.875rem', color:'#64748b'}}>
          <span>Page {flights.current_page} of {flights.last_page} — {flights.total} flights</span>
          <div style={{display:'flex', gap:'0.5rem'}}>
            {flights.prev_page_url && <button onClick={()=>router.get(flights.prev_page_url)} style={{padding:'4px 12px', background:'white', border:'1px solid #e2e8f0', borderRadius:'6px', cursor:'pointer', fontSize:'0.8rem'}}>← Prev</button>}
            {flights.next_page_url && <button onClick={()=>router.get(flights.next_page_url)} style={{padding:'4px 12px', background:'white', border:'1px solid #e2e8f0', borderRadius:'6px', cursor:'pointer', fontSize:'0.8rem'}}>Next →</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
