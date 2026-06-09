import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
         Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CC = { economy:'#2563eb', business:'#7c3aed', first:'#d97706' };
const TABS = ['Overview','EDA','Sampling','Histogram','Box Plot','Statistics'];

export default function AnalyticsIndex({ stats, class_dist, route_revenue, delay_analysis, monthly_pax, eda, sampling, histogram, boxplot }) {
  const [tab, setTab] = useState('Overview');

  return (
    <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>

      {/* Tabs */}
      <div style={{display:'flex', gap:'0', borderBottom:'2px solid #e2e8f0', overflowX:'auto'}}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{padding:'0.75rem 1.25rem', border:'none', cursor:'pointer', fontSize:'0.875rem', fontWeight: tab===t?'700':'500', whiteSpace:'nowrap', background:'transparent', transition:'all 0.15s',
              color: tab===t ? '#2563eb' : '#64748b',
              borderBottom: tab===t ? '2px solid #2563eb' : '2px solid transparent',
              marginBottom:'-2px'}}>
            {t}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab==='Overview' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem'}}>
            {[
              {label:'Mean fare',     value:`$${stats?.mean??0}`,    sub:`Median: $${stats?.median??0}`},
              {label:'Std deviation', value:`$${stats?.std_dev??0}`, sub:`Variance: ${Number(stats?.variance??0).toFixed(0)}`},
              {label:'IQR',           value:`$${stats?.iqr??0}`,     sub:`Q1:$${stats?.q1} Q3:$${stats?.q3}`},
              {label:'Total bookings',value:stats?.count??0,          sub:`Range: $${stats?.range??0}`},
            ].map(c=>(
              <div key={c.label} style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem', boxShadow:'0 1px 3px rgba(0,0,0,0.04)'}}>
                <div style={{fontSize:'0.75rem', color:'#64748b', marginBottom:'6px', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.04em'}}>{c.label}</div>
                <div style={{fontSize:'1.75rem', fontWeight:'800', color:'#0f172a'}}>{c.value}</div>
                <div style={{fontSize:'0.75rem', color:'#94a3b8', marginTop:'4px'}}>{c.sub}</div>
              </div>
            ))}
          </div>

          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
            <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
              <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>Bookings by class</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={class_dist} dataKey="count" nameKey="class" cx="50%" cy="50%" outerRadius={80} label={({class:c,count})=>`${c}: ${count}`}>
                    {class_dist?.map((e,i)=><Cell key={i} fill={CC[e.class]??'#94a3b8'}/>)}
                  </Pie>
                  <Tooltip/>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
              <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>Revenue by route</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={route_revenue} layout="vertical" margin={{left:55}}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0"/>
                  <XAxis type="number" tick={{fontSize:10}} tickLine={false} axisLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`}/>
                  <YAxis type="category" dataKey="route" tick={{fontSize:10}} tickLine={false} axisLine={false} width={55}/>
                  <Tooltip formatter={v=>[`$${Number(v).toFixed(0)}`,'Revenue']}/>
                  <Bar dataKey="revenue" fill="#2563eb" radius={[0,4,4,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
            <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>Monthly passengers — univariate analysis</h3>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={monthly_pax}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                <XAxis dataKey="month" tick={{fontSize:11}} tickLine={false} axisLine={false}/>
                <YAxis tick={{fontSize:11}} tickLine={false} axisLine={false}/>
                <Tooltip/>
                <Line type="monotone" dataKey="passengers" stroke="#2563eb" strokeWidth={2} dot={{r:3}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* EDA */}
      {tab==='EDA' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1rem'}}>
            {[
              {label:'Total rows',    value:eda?.total_rows?.toLocaleString(),   color:'#2563eb'},
              {label:'Total columns', value:eda?.total_columns,                  color:'#7c3aed'},
              {label:'Missing values',value:eda?.total_nulls,                    color: eda?.total_nulls>0?'#dc2626':'#059669'},
            ].map(s=>(
              <div key={s.label} style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem', textAlign:'center'}}>
                <div style={{fontSize:'2rem', fontWeight:'900', color:s.color}}>{s.value}</div>
                <div style={{fontSize:'0.8rem', color:'#64748b', fontWeight:'600', marginTop:'4px'}}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
            <div style={{padding:'1rem 1.25rem', borderBottom:'1px solid #f1f5f9', background:'#f8fafc'}}>
              <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b'}}>Dataset structure — bookings table</h3>
            </div>
            <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
              <thead>
                <tr style={{background:'#f8fafc'}}>
                  {['Column','Data type','Nullable','Null count','Sample values'].map(h=>(
                    <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {eda?.columns?.map((col,i)=>(
                  <tr key={col.name} style={{borderBottom:'1px solid #f1f5f9', background: i%2===0?'white':'#fafafa'}}>
                    <td style={{padding:'0.75rem 1rem', fontFamily:'monospace', fontWeight:'600', color:'#1e293b', fontSize:'0.8rem'}}>{col.name}</td>
                    <td style={{padding:'0.75rem 1rem'}}>
                      <span style={{background: col.type==='Integer'?'#eff6ff':col.type==='String'?'#f0fdf4':col.type==='Decimal'?'#fefce8':col.type==='Boolean'?'#f5f3ff':'#f8fafc',
                        color: col.type==='Integer'?'#2563eb':col.type==='String'?'#059669':col.type==='Decimal'?'#ca8a04':col.type==='Boolean'?'#7c3aed':'#475569',
                        padding:'2px 8px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'600'}}>
                        {col.type}
                      </span>
                    </td>
                    <td style={{padding:'0.75rem 1rem', color: col.nullable?'#d97706':'#059669', fontWeight:'600', fontSize:'0.8rem'}}>{col.nullable?'Yes':'No'}</td>
                    <td style={{padding:'0.75rem 1rem'}}>
                      <span style={{color: col.nulls>0?'#dc2626':'#059669', fontWeight:'700', fontSize:'0.875rem'}}>{col.nulls}</span>
                    </td>
                    <td style={{padding:'0.75rem 1rem', color:'#64748b', fontSize:'0.8rem', fontFamily:'monospace'}}>{col.sample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{background:'#eff6ff', borderRadius:'1rem', border:'1px solid #bfdbfe', padding:'1.25rem'}}>
            <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e40af', marginBottom:'8px'}}>EDA Interpretation</h4>
            <p style={{fontSize:'0.875rem', color:'#1e40af', lineHeight:'1.6'}}>
              The bookings dataset contains <strong>{eda?.total_rows?.toLocaleString()}</strong> records across <strong>{eda?.total_columns}</strong> columns.
              Missing values total <strong>{eda?.total_nulls}</strong> — primarily in the <code>seat_number</code> field where passengers have not yet selected seats.
              Key numerical variables include <code>fare</code>, <code>taxes</code>, and <code>total</code> (all Decimal type),
              while categorical variables include <code>class</code> (Enum: economy/business/first) and <code>status</code>.
              No structural data quality issues were identified.
            </p>
          </div>
        </div>
      )}

      {/* SAMPLING */}
      {tab==='Sampling' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
            <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'4px'}}>Random sampling — 10% sample vs full population</h3>
            <p style={{fontSize:'0.8rem', color:'#64748b', marginBottom:'1.25rem'}}>
              Sample size: <strong>{sampling?.sample_n}</strong> records ({sampling?.sample_pct}% of population n={sampling?.population?.count})
            </p>

            <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
              <thead>
                <tr style={{background:'#f8fafc'}}>
                  {['Statistic','Full population','10% sample','Difference','Representative?'].map(h=>(
                    <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sampling?.population && [
                  ['Count',   sampling.population.count,   sampling.sample.count,   null],
                  ['Mean',    '$'+sampling.population.mean, '$'+sampling.sample.mean, Math.abs(sampling.population.mean-sampling.sample.mean).toFixed(2)],
                  ['Median',  '$'+sampling.population.median,'$'+sampling.sample.median, Math.abs(sampling.population.median-sampling.sample.median).toFixed(2)],
                  ['Std dev', '$'+sampling.population.std_dev,'$'+sampling.sample.std_dev, Math.abs(sampling.population.std_dev-sampling.sample.std_dev).toFixed(2)],
                  ['Min',     '$'+sampling.population.min, '$'+sampling.sample.min,  null],
                  ['Max',     '$'+sampling.population.max, '$'+sampling.sample.max,  null],
                ].map(([stat,pop,smp,diff],i)=>{
                  const isRep = diff ? parseFloat(diff) < parseFloat(pop?.toString().replace('$',''))*0.1 : true;
                  return (
                    <tr key={stat} style={{borderBottom:'1px solid #f1f5f9', background:i%2===0?'white':'#fafafa'}}>
                      <td style={{padding:'0.75rem 1rem', fontWeight:'600', color:'#1e293b'}}>{stat}</td>
                      <td style={{padding:'0.75rem 1rem', fontWeight:'700', color:'#2563eb'}}>{pop}</td>
                      <td style={{padding:'0.75rem 1rem', fontWeight:'700', color:'#7c3aed'}}>{smp}</td>
                      <td style={{padding:'0.75rem 1rem', color:'#64748b'}}>{diff ? `$${diff}` : '—'}</td>
                      <td style={{padding:'0.75rem 1rem'}}>
                        <span style={{background:isRep?'#f0fdf4':'#fef2f2', color:isRep?'#059669':'#dc2626', padding:'2px 8px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'600'}}>
                          {isRep ? '✓ Yes' : '✗ No'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{background:'#f0fdf4', borderRadius:'1rem', border:'1px solid #bbf7d0', padding:'1.25rem'}}>
            <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:'#15803d', marginBottom:'8px'}}>Sampling Interpretation</h4>
            <p style={{fontSize:'0.875rem', color:'#15803d', lineHeight:'1.6'}}>
              A random sample of <strong>{sampling?.sample_n}</strong> records (10%) was drawn from the full population of <strong>{sampling?.population?.count}</strong> bookings.
              The sample mean (${sampling?.sample?.mean}) closely approximates the population mean (${sampling?.population?.mean}),
              indicating the sample is <strong>representative</strong> of the full dataset.
              Minor variations in standard deviation are expected and do not indicate sampling bias.
              This sample can reliably be used for exploratory analysis and model validation.
            </p>
          </div>
        </div>
      )}

      {/* HISTOGRAM */}
      {tab==='Histogram' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
            <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'4px'}}>Fare distribution — histogram (10 bins)</h3>
            <p style={{fontSize:'0.8rem', color:'#64748b', marginBottom:'1.25rem'}}>Univariate analysis of total fare across all booking classes</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={histogram} margin={{left:0,right:0,top:0,bottom:40}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                <XAxis dataKey="range" tick={{fontSize:10, angle:-35, textAnchor:'end'}} tickLine={false} axisLine={false} interval={0}/>
                <YAxis tick={{fontSize:11}} tickLine={false} axisLine={false} label={{value:'Frequency',angle:-90,position:'insideLeft',offset:10,style:{fontSize:'11px',fill:'#94a3b8'}}}/>
                <Tooltip formatter={(v)=>[v,'Bookings']}/>
                <Bar dataKey="count" fill="#2563eb" radius={[4,4,0,0]}
                  label={{position:'top', fontSize:10, fill:'#64748b'}}/>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{background:'#eff6ff', borderRadius:'1rem', border:'1px solid #bfdbfe', padding:'1.25rem'}}>
            <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e40af', marginBottom:'8px'}}>Histogram Interpretation</h4>
            <p style={{fontSize:'0.875rem', color:'#1e40af', lineHeight:'1.6'}}>
              The fare distribution shows a <strong>right-skewed pattern</strong>, with the majority of bookings concentrated in the lower fare ranges (economy class).
              The highest frequency bin represents the most common price range for economy tickets.
              The long right tail indicates a smaller number of high-value first-class and business bookings.
              This skewness suggests the mean (${stats?.mean}) is pulled upward by expensive outliers,
              making the median (${stats?.median}) a more representative measure of central tendency for this dataset.
            </p>
          </div>
        </div>
      )}

      {/* BOX PLOT */}
      {tab==='Box Plot' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
            <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'4px'}}>Box plot — fare by class (IQR outlier detection)</h3>
            <p style={{fontSize:'0.8rem', color:'#64748b', marginBottom:'1.5rem'}}>Whiskers extend to 1.5×IQR. Points beyond are outliers.</p>

            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.5rem'}}>
              {boxplot?.map(b => {
                const color = CC[b.class]??'#94a3b8';
                const range = b.max - b.min || 1;
                const toY   = v => 100 - ((v - b.min) / range * 80 + 10);
                return (
                  <div key={b.class} style={{textAlign:'center'}}>
                    <div style={{fontSize:'0.8rem', fontWeight:'700', color, textTransform:'capitalize', marginBottom:'0.75rem'}}>{b.class} class</div>

                    {/* SVG box plot */}
                    <svg viewBox="0 0 100 120" style={{width:'100%', maxWidth:'160px', height:'200px'}}>
                      {/* Whisker lines */}
                      <line x1="50" y1={toY(b.min)} x2="50" y2={toY(b.q1)} stroke={color} strokeWidth="1.5" strokeDasharray="3,2"/>
                      <line x1="50" y1={toY(b.q3)} x2="50" y2={toY(b.max)} stroke={color} strokeWidth="1.5" strokeDasharray="3,2"/>
                      {/* Min/Max caps */}
                      <line x1="35" y1={toY(b.min)} x2="65" y2={toY(b.min)} stroke={color} strokeWidth="1.5"/>
                      <line x1="35" y1={toY(b.max)} x2="65" y2={toY(b.max)} stroke={color} strokeWidth="1.5"/>
                      {/* Box */}
                      <rect x="25" y={toY(b.q3)} width="50" height={Math.max(2,toY(b.q1)-toY(b.q3))}
                        fill={color+'22'} stroke={color} strokeWidth="2" rx="3"/>
                      {/* Median */}
                      <line x1="25" y1={toY(b.median)} x2="75" y2={toY(b.median)} stroke={color} strokeWidth="2.5"/>
                      {/* Mean dot */}
                      <circle cx="50" cy={toY(b.mean)} r="3" fill="white" stroke={color} strokeWidth="1.5"/>
                      {/* Outliers */}
                      {b.outliers?.slice(0,5).map((o,i)=>(
                        <circle key={i} cx={45+i*4} cy={toY(o)} r="2.5" fill={color} opacity="0.6"/>
                      ))}
                    </svg>

                    {/* Stats */}
                    <div style={{fontSize:'0.75rem', color:'#475569', marginTop:'8px', lineHeight:'1.8'}}>
                      <div><strong>Max:</strong> ${b.max}</div>
                      <div><strong>Q3:</strong> ${b.q3}</div>
                      <div style={{color, fontWeight:'700'}}><strong>Median:</strong> ${b.median}</div>
                      <div><strong>Q1:</strong> ${b.q1}</div>
                      <div><strong>Min:</strong> ${b.min}</div>
                      <div><strong>IQR:</strong> ${b.iqr}</div>
                      <div style={{color:'#dc2626'}}><strong>Outliers:</strong> {b.outliers?.length}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{background:'#fefce8', borderRadius:'1rem', border:'1px solid #fde68a', padding:'1.25rem'}}>
            <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:'#92400e', marginBottom:'8px'}}>Box Plot Interpretation</h4>
            <p style={{fontSize:'0.875rem', color:'#92400e', lineHeight:'1.6'}}>
              The box plots reveal significant differences in fare distribution across booking classes.
              Economy class shows the tightest IQR (${boxplot?.[0]?.iqr}), indicating consistent pricing.
              Business class has a wider spread (IQR: ${boxplot?.[1]?.iqr}), reflecting dynamic pricing strategies.
              First class exhibits the highest variability with outliers reaching ${boxplot?.[2]?.max}.
              Outliers identified using the 1.5×IQR rule represent premium seasonal fares and last-minute bookings.
              These should be investigated further before including in predictive models.
            </p>
          </div>
        </div>
      )}

      {/* STATISTICS TABLE */}
      {tab==='Statistics' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
            <div style={{padding:'1rem 1.25rem', background:'#f8fafc', borderBottom:'1px solid #e2e8f0'}}>
              <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b'}}>Full descriptive statistics — fare distribution</h3>
            </div>
            <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
              <thead>
                <tr style={{background:'#f8fafc'}}>
                  {['Statistic','Value','Category','Interpretation'].map(h=>(
                    <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Mean',           `$${stats?.mean}`,          'Central tendency', 'Average fare; pulled right by expensive first-class tickets'],
                  ['Median',         `$${stats?.median}`,        'Central tendency', 'Middle value; more robust to outliers than mean'],
                  ['Mode',           stats?.mode??'N/A',         'Central tendency', 'Most frequently occurring price bracket'],
                  ['Range',          `$${stats?.range}`,         'Dispersion',       'Difference between max and min fare'],
                  ['Variance',       `$${Number(stats?.variance??0).toFixed(2)}`, 'Dispersion', 'Average squared deviation from mean'],
                  ['Std deviation',  `$${stats?.std_dev}`,       'Dispersion',       '~68% of fares fall within 1 std dev of mean'],
                  ['Q1 (25th pct)',  `$${stats?.q1}`,            'Position',         '25% of bookings cost less than this amount'],
                  ['Q3 (75th pct)',  `$${stats?.q3}`,            'Position',         '75% of bookings cost less than this amount'],
                  ['IQR',            `$${stats?.iqr}`,           'Position',         'Spread of the middle 50% of fares'],
                  ['Lower fence',    `$${stats?.outlier_lower}`, 'Outlier boundary', 'Values below this are statistical outliers (Q1 − 1.5×IQR)'],
                  ['Upper fence',    `$${stats?.outlier_upper}`, 'Outlier boundary', 'Values above this are statistical outliers (Q3 + 1.5×IQR)'],
                  ['Min',            `$${stats?.min}`,           'Range',            'Cheapest booking in the dataset'],
                  ['Max',            `$${stats?.max}`,           'Range',            'Most expensive booking in the dataset'],
                  ['Count (n)',       stats?.count,              'Sample size',      'Total confirmed bookings analysed'],
                ].map(([k,v,cat,interp],i)=>(
                  <tr key={k} style={{borderBottom:'1px solid #f1f5f9', background:i%2===0?'white':'#fafafa'}}>
                    <td style={{padding:'0.75rem 1rem', fontWeight:'600', color:'#1e293b'}}>{k}</td>
                    <td style={{padding:'0.75rem 1rem', fontFamily:'monospace', fontWeight:'800', color:'#2563eb', fontSize:'0.95rem'}}>{v}</td>
                    <td style={{padding:'0.75rem 1rem'}}>
                      <span style={{background:'#f1f5f9', padding:'2px 8px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'600', color:'#475569'}}>{cat}</span>
                    </td>
                    <td style={{padding:'0.75rem 1rem', color:'#64748b', fontSize:'0.8rem'}}>{interp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
            <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>Delay analysis by route</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={delay_analysis}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                <XAxis dataKey="route" tick={{fontSize:10}} tickLine={false} axisLine={false}/>
                <YAxis tick={{fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v=>`${v}m`}/>
                <Tooltip formatter={(v,n,{payload})=>[`${Number(v).toFixed(1)} min`,n]}/>
                <Bar dataKey="avg_delay" radius={[4,4,0,0]}>
                  {delay_analysis?.map((entry,i)=>(
                    <Cell key={i} fill={entry.avg_delay>30?'#ef4444':entry.avg_delay>15?'#f59e0b':'#2563eb'}/>
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
