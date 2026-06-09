import { router } from '@inertiajs/react';

export default function DSAIndex({ backtracking, avl_results, avl_height, kmp_results, kmp_pattern, graph_nodes }) {
  return (
    <div style={{display:'flex', flexDirection:'column', gap:'1.25rem'}}>

      {/* Header */}
      <div style={{background:'linear-gradient(135deg, #0f172a, #1e3a5f)', borderRadius:'1rem', padding:'1.5rem', color:'white'}}>
        <h2 style={{fontSize:'1.25rem', fontWeight:'800', marginBottom:'6px'}}>DSA Algorithms — Live Demonstration</h2>
        <p style={{color:'#94a3b8', fontSize:'0.875rem'}}>AVL Tree · KMP String Search · Recursive Backtracking · Graph: {graph_nodes} nodes</p>
      </div>

      {/* Stats row */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem'}}>
        {[
          {label:'Graph nodes',       value:graph_nodes,            color:'#2563eb', bg:'#eff6ff'},
          {label:'AVL Tree height',   value:avl_height,             color:'#7c3aed', bg:'#f5f3ff'},
          {label:'Price range hits',  value:avl_results?.length,    color:'#059669', bg:'#f0fdf4'},
          {label:'KMP matches',       value:kmp_results?.length,    color:'#d97706', bg:'#fefce8'},
        ].map(s=>(
          <div key={s.label} style={{background:s.bg, borderRadius:'1rem', border:`1px solid ${s.color}22`, padding:'1.25rem'}}>
            <div style={{fontSize:'0.75rem', color:'#64748b', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:'6px'}}>{s.label}</div>
            <div style={{fontSize:'2rem', fontWeight:'900', color:s.color}}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Backtracking */}
      <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
        <div style={{padding:'1rem 1.25rem', background:'linear-gradient(135deg, #fef2f2, #fff7f0)', borderBottom:'1px solid #fecaca'}}>
          <h3 style={{fontSize:'0.9rem', fontWeight:'700', color:'#dc2626', marginBottom:'2px'}}>
            🔄 Phase 5: Recursive Backtracking — Flight Rerouting
          </h3>
          <p style={{fontSize:'0.8rem', color:'#64748b'}}>
            Hub <strong style={{color:'#dc2626'}}>{backtracking?.blocked_hub}</strong> blocked —
            finding all alternative paths from <strong>{backtracking?.from}</strong> to <strong>{backtracking?.to}</strong>.
            Found <strong>{backtracking?.paths_found}</strong> alternative routes.
          </p>
        </div>
        <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
          <thead style={{background:'#f8fafc'}}>
            <tr>
              {['Rank','Alternative path','Total fare','Hops','Type'].map(h=>(
                <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {backtracking?.paths?.map((p,i)=>(
              <tr key={i} style={{borderBottom:'1px solid #f1f5f9', background:i===0?'#f0fdf4':'white'}}>
                <td style={{padding:'0.875rem 1rem'}}>
                  <span style={{background:i===0?'#dcfce7':'#f1f5f9', color:i===0?'#15803d':'#475569', padding:'2px 8px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'700'}}>
                    #{i+1} {i===0?'BEST':''}
                  </span>
                </td>
                <td style={{padding:'0.875rem 1rem', fontFamily:'monospace', fontWeight:'600', color:'#1e293b', fontSize:'0.8rem'}}>{p.route}</td>
                <td style={{padding:'0.875rem 1rem', fontWeight:'700', color:'#059669'}}>${p.cost}</td>
                <td style={{padding:'0.875rem 1rem', color:'#64748b'}}>{p.hops} stops</td>
                <td style={{padding:'0.875rem 1rem'}}>
                  <span style={{background:'#eff6ff', color:'#2563eb', padding:'2px 8px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'600'}}>
                    {p.hops===1?'Direct':'Multi-hop'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AVL + KMP side by side */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>

        {/* AVL Tree */}
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
          <div style={{padding:'1rem 1.25rem', background:'linear-gradient(135deg, #f5f3ff, #eff6ff)', borderBottom:'1px solid #ddd6fe'}}>
            <h3 style={{fontSize:'0.9rem', fontWeight:'700', color:'#7c3aed', marginBottom:'2px'}}>
              🌳 Phase 3: AVL Tree — Price Range Query
            </h3>
            <p style={{fontSize:'0.8rem', color:'#64748b'}}>Flights priced $200–$500 · O(log n + k) · Tree height: {avl_height}</p>
          </div>
          <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.8rem'}}>
            <thead style={{background:'#f8fafc'}}>
              <tr>
                {['Flight','Price'].map(h=>(
                  <th key={h} style={{textAlign:'left', padding:'0.6rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', borderBottom:'1px solid #e2e8f0'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {avl_results?.slice(0,8).map((r,i)=>(
                <tr key={i} style={{borderBottom:'1px solid #f1f5f9'}}>
                  <td style={{padding:'0.6rem 1rem', fontWeight:'600', color:'#7c3aed'}}>{r.flight}</td>
                  <td style={{padding:'0.6rem 1rem', fontWeight:'700', color:'#059669'}}>${r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* KMP */}
        <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
          <div style={{padding:'1rem 1.25rem', background:'linear-gradient(135deg, #fefce8, #f0fdf4)', borderBottom:'1px solid #fde68a'}}>
            <h3 style={{fontSize:'0.9rem', fontWeight:'700', color:'#ca8a04', marginBottom:'2px'}}>
              🔍 Phase 4: KMP String Matching — Passenger Search
            </h3>
            <p style={{fontSize:'0.8rem', color:'#64748b'}}>Pattern: "<strong>"{kmp_pattern}"</strong>" · O(n+m) · {kmp_results?.length} matches found</p>
          </div>
          <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.8rem'}}>
            <thead style={{background:'#f8fafc'}}>
              <tr>
                {['Passenger','Email'].map(h=>(
                  <th key={h} style={{textAlign:'left', padding:'0.6rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', borderBottom:'1px solid #e2e8f0'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {kmp_results?.map((p,i)=>(
                <tr key={i} style={{borderBottom:'1px solid #f1f5f9'}}>
                  <td style={{padding:'0.6rem 1rem', fontWeight:'600', color:'#ca8a04'}}>{p.first_name} {p.last_name}</td>
                  <td style={{padding:'0.6rem 1rem', color:'#64748b', fontSize:'0.75rem'}}>{p.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
