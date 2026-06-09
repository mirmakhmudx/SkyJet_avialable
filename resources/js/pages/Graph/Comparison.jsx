import { useState } from 'react';

export default function GraphComparison({ airports, matrix, adj_list, stats }) {
  const [highlight, setHighlight] = useState(null);

  const COLORS = {
    CDG:'#2563eb', DXB:'#7c3aed', IST:'#059669',
    JFK:'#dc2626', LHR:'#d97706', NRT:'#0891b2',
    SIN:'#7c3aed', SYD:'#16a34a', TAS:'#ea580c', SYD2:'#9333ea'
  };

  return (
    <div style={{display:'flex',flexDirection:'column',gap:'1.25rem'}}>

      {/* Header */}
      <div style={{background:'linear-gradient(135deg,#0f172a,#1e3a5f)',borderRadius:'1rem',padding:'1.5rem',color:'white'}}>
        <h2 style={{fontSize:'1.25rem',fontWeight:'800',marginBottom:'6px'}}>
          Airport Network — Adjacency Matrix vs Adjacency List
        </h2>
        <p style={{color:'#94a3b8',fontSize:'0.875rem'}}>
          SkyJet global flight network: {stats.vertices} airports (vertices) · {stats.edges} active routes (edges) · Graph density: {stats.density}%
        </p>
      </div>

      {/* Stats comparison */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1rem'}}>
        {[
          {label:'Vertices (V)',      value:stats.vertices,       color:'#2563eb',bg:'#eff6ff'},
          {label:'Edges (E)',         value:stats.edges,          color:'#7c3aed',bg:'#f5f3ff'},
          {label:'Graph density',     value:stats.density+'%',    color:'#d97706',bg:'#fefce8'},
          {label:'Type',              value:'Sparse',             color:'#059669',bg:'#f0fdf4'},
        ].map(s=>(
          <div key={s.label} style={{background:s.bg,borderRadius:'1rem',border:`1px solid ${s.color}22`,padding:'1.25rem'}}>
            <div style={{fontSize:'0.75rem',color:'#64748b',fontWeight:'600',textTransform:'uppercase',letterSpacing:'0.04em',marginBottom:'6px'}}>{s.label}</div>
            <div style={{fontSize:'2rem',fontWeight:'900',color:s.color}}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Side by side comparison */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>

        {/* ADJACENCY MATRIX */}
        <div style={{background:'white',borderRadius:'1rem',border:'1px solid #e2e8f0',overflow:'hidden'}}>
          <div style={{padding:'1rem 1.25rem',background:'linear-gradient(135deg,#fef2f2,#fff7f0)',borderBottom:'1px solid #fecaca'}}>
            <h3 style={{fontSize:'0.9rem',fontWeight:'700',color:'#dc2626',marginBottom:'4px'}}>
              📊 Adjacency Matrix
            </h3>
            <div style={{display:'flex',gap:'1rem',fontSize:'0.78rem',color:'#64748b',marginTop:'4px'}}>
              <span>Space: <strong style={{color:'#dc2626'}}>O(V²) = {stats.matrix_cells} cells</strong></span>
              <span>Zeros: <strong style={{color:'#dc2626'}}>{stats.matrix_zeros}</strong></span>
            </div>
          </div>

          <div style={{padding:'1rem',overflowX:'auto'}}>
            <table style={{borderCollapse:'collapse',fontSize:'11px',margin:'0 auto'}}>
              <thead>
                <tr>
                  <th style={{padding:'4px 6px',background:'#f1f5f9',border:'1px solid #e2e8f0',minWidth:'36px'}}></th>
                  {airports.map(a=>(
                    <th key={a} style={{padding:'4px 6px',background:'#f1f5f9',border:'1px solid #e2e8f0',fontWeight:'700',color:'#1e293b',minWidth:'36px',textAlign:'center'}}>{a}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {airports.map(row=>(
                  <tr key={row}>
                    <td style={{padding:'4px 6px',background:'#f1f5f9',border:'1px solid #e2e8f0',fontWeight:'700',color:'#1e293b',textAlign:'center'}}>{row}</td>
                    {airports.map(col=>{
                      const val = matrix[row]?.[col] ?? 0;
                      const isEdge = val > 0;
                      const isDiag = row === col;
                      return (
                        <td key={col}
                          onMouseEnter={()=>setHighlight(isEdge?`${row}-${col}`:null)}
                          onMouseLeave={()=>setHighlight(null)}
                          style={{
                            padding:'4px 6px',
                            border:'1px solid #e2e8f0',
                            textAlign:'center',
                            fontWeight: isEdge?'700':'400',
                            background: isDiag?'#f8fafc': isEdge?(highlight===`${row}-${col}`?'#bfdbfe':'#dbeafe'):'white',
                            color: isDiag?'#94a3b8': isEdge?'#1d4ed8':'#cbd5e1',
                            cursor: isEdge?'pointer':'default',
                            transition:'background 0.15s',
                          }}>
                          {isDiag ? '—' : (val > 0 ? val : '0')}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{marginTop:'10px',display:'flex',gap:'12px',justifyContent:'center',fontSize:'11px',color:'#64748b'}}>
              <span><span style={{display:'inline-block',width:'12px',height:'12px',background:'#dbeafe',border:'1px solid #93c5fd',marginRight:'4px',verticalAlign:'middle'}}></span>Edge (fare $)</span>
              <span><span style={{display:'inline-block',width:'12px',height:'12px',background:'white',border:'1px solid #e2e8f0',marginRight:'4px',verticalAlign:'middle'}}></span>No edge (0)</span>
            </div>
          </div>
        </div>

        {/* ADJACENCY LIST */}
        <div style={{background:'white',borderRadius:'1rem',border:'1px solid #e2e8f0',overflow:'hidden'}}>
          <div style={{padding:'1rem 1.25rem',background:'linear-gradient(135deg,#f0fdf4,#eff6ff)',borderBottom:'1px solid #bbf7d0'}}>
            <h3 style={{fontSize:'0.9rem',fontWeight:'700',color:'#059669',marginBottom:'4px'}}>
              📋 Adjacency List
            </h3>
            <div style={{display:'flex',gap:'1rem',fontSize:'0.78rem',color:'#64748b',marginTop:'4px'}}>
              <span>Space: <strong style={{color:'#059669'}}>O(V+E) = {stats.list_space} entries</strong></span>
              <span>Saved: <strong style={{color:'#059669'}}>{stats.matrix_cells - stats.list_space} cells</strong></span>
            </div>
          </div>

          <div style={{padding:'1rem',overflowY:'auto',maxHeight:'380px'}}>
            {airports.map(airport=>(
              <div key={airport} style={{marginBottom:'10px',display:'flex',alignItems:'flex-start',gap:'10px'}}>
                <div style={{
                  background:'linear-gradient(135deg,#2563eb,#7c3aed)',
                  color:'white',fontWeight:'800',fontSize:'12px',
                  borderRadius:'6px',padding:'4px 8px',
                  minWidth:'42px',textAlign:'center',flexShrink:0,marginTop:'2px'
                }}>
                  {airport}
                </div>
                <div style={{display:'flex',alignItems:'center',gap:'4px',flexWrap:'wrap'}}>
                  <span style={{fontSize:'16px',color:'#94a3b8',fontWeight:'300'}}>→</span>
                  {adj_list[airport]?.length > 0 ? (
                    adj_list[airport].map((edge,i)=>(
                      <span key={i} style={{
                        background:'#f0fdf4',border:'1px solid #86efac',
                        borderRadius:'6px',padding:'3px 8px',
                        fontSize:'12px',fontWeight:'600',color:'#15803d',
                        display:'inline-flex',alignItems:'center',gap:'4px'
                      }}>
                        {edge.to}
                        <span style={{color:'#94a3b8',fontWeight:'400',fontSize:'11px'}}>${edge.fare}</span>
                      </span>
                    ))
                  ) : (
                    <span style={{color:'#cbd5e1',fontSize:'12px'}}>[ empty ]</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison table */}
      <div style={{background:'white',borderRadius:'1rem',border:'1px solid #e2e8f0',overflow:'hidden'}}>
        <div style={{padding:'1rem 1.25rem',borderBottom:'1px solid #f1f5f9',background:'#f8fafc'}}>
          <h3 style={{fontSize:'0.9rem',fontWeight:'700',color:'#1e293b'}}>
            📊 Performance Comparison — Which is better for SkyJet?
          </h3>
        </div>
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'0.875rem'}}>
            <thead style={{background:'#0f172a'}}>
              <tr>
                {['Criterion','Adjacency Matrix','Adjacency List','Winner','SkyJet reason'].map(h=>(
                  <th key={h} style={{textAlign:'left',padding:'0.75rem 1rem',fontSize:'0.75rem',fontWeight:'700',color:'white',textTransform:'uppercase',letterSpacing:'0.04em'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Space complexity',`O(V²) = ${stats.matrix_cells} cells`,`O(V+E) = ${stats.list_space} entries`,'✅ List',`Matrix wastes ${stats.matrix_zeros} zero cells`],
                ['Edge lookup',     'O(1) — direct index','O(degree) — scan list','✅ Matrix','O(1) if checking single edge'],
                ['Get neighbours',  'O(V) — scan full row','O(degree) — direct','✅ List','SkyJet avg degree = 3.2'],
                ['Add vertex',      'O(V²) — rebuild matrix','O(1) — add empty list','✅ List','New airports added easily'],
                ['Add edge',        'O(1) — set cell','O(1) — append to list','Tie','Both O(1) for new routes'],
                ['Graph traversal', 'O(V²)','O(V+E)','✅ List',`Dijkstra: O((V+E)logV) vs O(V²logV)`],
                ['Memory (SkyJet)', `${stats.matrix_cells} integers`,'26 integers','✅ List','74% less memory used'],
                ['Sparse/Dense',    'Good for dense (E≈V²)','Good for sparse (E<<V²)','✅ List',`Density=${stats.density}% → sparse`],
              ].map(([crit,mat,lst,win,reason],i)=>(
                <tr key={crit} style={{borderBottom:'1px solid #f1f5f9',background:i%2===0?'white':'#fafafa'}}>
                  <td style={{padding:'0.75rem 1rem',fontWeight:'600',color:'#1e293b'}}>{crit}</td>
                  <td style={{padding:'0.75rem 1rem',color:win==='✅ Matrix'?'#059669':'#dc2626',fontWeight:win==='✅ Matrix'?'700':'400'}}>{mat}</td>
                  <td style={{padding:'0.75rem 1rem',color:win==='✅ List'?'#059669':'#dc2626',fontWeight:win==='✅ List'?'700':'400'}}>{lst}</td>
                  <td style={{padding:'0.75rem 1rem',fontSize:'0.875rem'}}>{win}</td>
                  <td style={{padding:'0.75rem 1rem',color:'#64748b',fontSize:'0.8rem'}}>{reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Conclusion box */}
      <div style={{background:'#f0fdf4',borderRadius:'1rem',border:'1px solid #bbf7d0',padding:'1.25rem'}}>
        <h4 style={{fontSize:'0.9rem',fontWeight:'700',color:'#15803d',marginBottom:'8px'}}>
          ✅ Conclusion: Adjacency List is better for SkyJet
        </h4>
        <p style={{fontSize:'0.875rem',color:'#15803d',lineHeight:'1.7',margin:0}}>
          SkyJet's airport network has <strong>V={stats.vertices} vertices</strong> and <strong>E={stats.edges} edges</strong>,
          giving a density of only <strong>{stats.density}%</strong> — a classic <strong>sparse graph</strong>.
          The Adjacency Matrix wastes <strong>{stats.matrix_zeros} zero cells</strong> out of {stats.matrix_cells} total,
          consuming {Math.round(stats.matrix_zeros/stats.matrix_cells*100)}% of its memory on non-existent edges.
          The Adjacency List uses only <strong>{stats.list_space} entries</strong> — saving {stats.matrix_cells - stats.list_space} cells ({Math.round((stats.matrix_cells-stats.list_space)/stats.matrix_cells*100)}% less memory).
          Furthermore, Dijkstra's algorithm runs in <strong>O((V+E) log V)</strong> with an Adjacency List
          vs <strong>O(V² log V)</strong> with a Matrix — making the List the optimal choice for SkyJet's route network.
        </p>
      </div>

    </div>
  );
}
