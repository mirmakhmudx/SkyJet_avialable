import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
         ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

const TABS = ['Forecast chart','Regression','Technique comparison','Evaluation'];

export default function ForecastingIndex({ monthly_revenue, forecast, moving_avg, regression, r_squared, accuracy, comparison }) {
  const [tab, setTab] = useState('Forecast chart');

  const combined = (monthly_revenue??[]).map((d,i) => ({
    month:      d.month,
    actual:     Math.round(d.revenue),
    forecast:   forecast?.[i]?.value ? Math.round(forecast[i].value) : undefined,
    moving_avg: moving_avg?.find(m=>m.month===d.month)?.value,
  }));
  const fOnly = (forecast??[]).filter(f=>f.forecast).map(f=>({
    month: f.month, forecast: Math.round(f.value)
  }));

  return (
    <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>

      {/* Tabs */}
      <div style={{display:'flex', gap:'0', borderBottom:'2px solid #e2e8f0'}}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{padding:'0.75rem 1.25rem', border:'none', cursor:'pointer', fontSize:'0.875rem', fontWeight:tab===t?'700':'500', background:'transparent', transition:'all 0.15s', whiteSpace:'nowrap',
              color: tab===t?'#2563eb':'#64748b',
              borderBottom: tab===t?'2px solid #2563eb':'2px solid transparent',
              marginBottom:'-2px'}}>
            {t}
          </button>
        ))}
      </div>

      {/* FORECAST CHART */}
      {tab==='Forecast chart' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1rem'}}>
            {[
              {label:'R² (regression)',    value:r_squared,        sub:'Model fit quality',       color:'#2563eb'},
              {label:'MAE (moving avg)',   value:`$${accuracy?.mae}`, sub:'Mean absolute error', color:'#7c3aed'},
              {label:'MAPE',              value:`${accuracy?.mape}%`, sub:'Mean abs % error',    color:'#059669'},
            ].map(s=>(
              <div key={s.label} style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
                <div style={{fontSize:'0.75rem', color:'#64748b', marginBottom:'6px', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.04em'}}>{s.label}</div>
                <div style={{fontSize:'1.75rem', fontWeight:'800', color:s.color}}>{s.value}</div>
                <div style={{fontSize:'0.75rem', color:'#94a3b8', marginTop:'4px'}}>{s.sub}</div>
              </div>
            ))}
          </div>

          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem'}}>
              <div>
                <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b'}}>Revenue forecast — exponential smoothing (α=0.3)</h3>
                <p style={{fontSize:'0.8rem', color:'#64748b', marginTop:'2px'}}>Historical data + 3-month ahead forecast</p>
              </div>
              <div style={{display:'flex', gap:'1.25rem', fontSize:'0.78rem', color:'#64748b'}}>
                <span style={{display:'flex', alignItems:'center', gap:'5px'}}><span style={{width:'20px', height:'2px', background:'#2563eb', display:'inline-block'}}/> Actual</span>
                <span style={{display:'flex', alignItems:'center', gap:'5px'}}><span style={{width:'20px', height:'2px', background:'#ef4444', borderTop:'2px dashed #ef4444', display:'inline-block'}}/> Forecast</span>
                <span style={{display:'flex', alignItems:'center', gap:'5px'}}><span style={{width:'20px', height:'2px', background:'#10b981', display:'inline-block'}}/> Moving avg</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={[...combined,...fOnly]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                <XAxis dataKey="month" tick={{fontSize:10}} tickLine={false} axisLine={false}/>
                <YAxis tick={{fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v=>v?`$${(v/1000).toFixed(0)}K`:''}/>
                <Tooltip formatter={(v,n)=>[v?`$${Number(v).toFixed(0)}`:'—',n]}/>
                <Line type="monotone" dataKey="actual"     stroke="#2563eb" strokeWidth={2.5} dot={{r:3}} connectNulls={false}/>
                <Line type="monotone" dataKey="forecast"   stroke="#ef4444" strokeWidth={2} strokeDasharray="5 4" dot={{r:4,fill:'#ef4444'}} connectNulls/>
                <Line type="monotone" dataKey="moving_avg" stroke="#10b981" strokeWidth={1.5} dot={false} strokeDasharray="2 3"/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* REGRESSION */}
      {tab==='Regression' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem'}}>
              <div>
                <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b'}}>Simple linear regression — aircraft capacity vs flight revenue</h3>
                <p style={{fontSize:'0.8rem', color:'#64748b', marginTop:'2px'}}>Each point = one flight. Positive slope confirms larger aircraft generate more revenue.</p>
              </div>
              <span style={{background:'#eff6ff', color:'#2563eb', padding:'4px 12px', borderRadius:'9999px', fontSize:'0.8rem', fontWeight:'700'}}>R² = {r_squared}</span>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                <XAxis type="number" dataKey="seats" name="Seats" tick={{fontSize:11}} tickLine={false} axisLine={false} label={{value:'Aircraft seats',position:'insideBottom',offset:-5,fontSize:11,fill:'#94a3b8'}}/>
                <YAxis type="number" dataKey="revenue" name="Revenue" tick={{fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v=>`$${v}K`}/>
                <Tooltip cursor={{strokeDasharray:'3 3'}} formatter={(v,n)=>[n==='seats'?v:`$${v}K`,n]}/>
                <Scatter data={regression} fill="#2563eb" opacity={0.7}/>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div style={{background:'#eff6ff', borderRadius:'1rem', border:'1px solid #bfdbfe', padding:'1.25rem'}}>
            <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e40af', marginBottom:'8px'}}>Regression Interpretation</h4>
            <p style={{fontSize:'0.875rem', color:'#1e40af', lineHeight:'1.6'}}>
              R² = <strong>{r_squared}</strong> indicates that <strong>{Math.round(r_squared*100)}%</strong> of revenue variation
              is explained by aircraft seat capacity. The positive slope confirms a strong linear relationship —
              each additional seat corresponds to higher revenue per flight.
              This supports fleet planning decisions: deploying larger aircraft on high-demand routes
              (e.g. TAS→LHR, DXB→JFK) maximises revenue per departure.
              The remaining {Math.round((1-r_squared)*100)}% variance is attributable to factors such as
              booking class mix, seasonal demand, and route distance.
            </p>
          </div>

          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.25rem'}}>
            <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>Regression equation</h4>
            <div style={{background:'#f8fafc', borderRadius:'0.75rem', padding:'1rem', fontFamily:'monospace', fontSize:'0.9rem', color:'#1e293b', textAlign:'center', letterSpacing:'0.02em'}}>
              Revenue ($K) = β₀ + β₁ × Seats + ε
            </div>
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1rem', marginTop:'1rem'}}>
              {[
                ['R² (fit)',    r_squared,          'How well the model fits'],
                ['RMSE',       `$${accuracy?.rmse}`, 'Avg prediction error'],
                ['Interpretation','Positive slope', 'More seats = more revenue'],
              ].map(([k,v,d])=>(
                <div key={k} style={{textAlign:'center', padding:'0.75rem', background:'#f8fafc', borderRadius:'0.75rem'}}>
                  <div style={{fontSize:'0.7rem', color:'#94a3b8', fontWeight:'600', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'4px'}}>{k}</div>
                  <div style={{fontSize:'1rem', fontWeight:'800', color:'#2563eb'}}>{v}</div>
                  <div style={{fontSize:'0.72rem', color:'#64748b', marginTop:'2px'}}>{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TECHNIQUE COMPARISON — M3 */}
      {tab==='Technique comparison' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', overflow:'hidden'}}>
            <div style={{padding:'1rem 1.25rem', background:'#f8fafc', borderBottom:'1px solid #e2e8f0'}}>
              <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b'}}>M3 — Predictive technique comparison</h3>
              <p style={{fontSize:'0.8rem', color:'#64748b', marginTop:'2px'}}>Comparing three forecasting methods applied to SkyJet revenue data</p>
            </div>
            <div style={{overflowX:'auto'}}>
              <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.875rem'}}>
                <thead>
                  <tr style={{background:'#f8fafc'}}>
                    {['Technique','Type','Accuracy','Assumptions','Best for','Limitation','Complexity'].map(h=>(
                      <th key={h} style={{textAlign:'left', padding:'0.75rem 1rem', fontSize:'0.7rem', fontWeight:'700', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid #e2e8f0', whiteSpace:'nowrap'}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison?.map((row,i)=>(
                    <tr key={i} style={{borderBottom:'1px solid #f1f5f9', background:i%2===0?'white':'#fafafa'}}>
                      <td style={{padding:'0.875rem 1rem', fontWeight:'700', color:'#1e293b', whiteSpace:'nowrap'}}>{row.technique}</td>
                      <td style={{padding:'0.875rem 1rem'}}>
                        <span style={{background:'#eff6ff', color:'#2563eb', padding:'2px 8px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'600'}}>{row.type}</span>
                      </td>
                      <td style={{padding:'0.875rem 1rem', color:'#059669', fontWeight:'600', fontSize:'0.8rem'}}>{row.accuracy}</td>
                      <td style={{padding:'0.875rem 1rem', color:'#475569', fontSize:'0.8rem', maxWidth:'180px'}}>{row.assumptions}</td>
                      <td style={{padding:'0.875rem 1rem', color:'#475569', fontSize:'0.8rem', maxWidth:'180px'}}>{row.best_for}</td>
                      <td style={{padding:'0.875rem 1rem', color:'#dc2626', fontSize:'0.8rem', maxWidth:'160px'}}>{row.limitation}</td>
                      <td style={{padding:'0.875rem 1rem'}}>
                        <span style={{background:'#f1f5f9', color:'#475569', padding:'2px 8px', borderRadius:'9999px', fontSize:'0.75rem', fontWeight:'600'}}>{row.complexity}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{background:'#f0fdf4', borderRadius:'1rem', border:'1px solid #bbf7d0', padding:'1.25rem'}}>
            <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:'#15803d', marginBottom:'8px'}}>M3 Comparison conclusion</h4>
            <p style={{fontSize:'0.875rem', color:'#15803d', lineHeight:'1.6'}}>
              For SkyJet's short-term revenue forecasting (1–3 months), <strong>Exponential Smoothing</strong> produced
              the most actionable results due to its ability to weight recent data more heavily (α=0.3) and project trend forward.
              <strong> Linear Regression</strong> excels at explaining the relationship between capacity and revenue (R²={r_squared}),
              making it valuable for fleet planning. <strong>Moving Average</strong> serves best as a baseline benchmark —
              simple to compute but prone to lag, especially during growth periods.
              In practice, combining exponential smoothing for short-term forecasts with regression for structural analysis
              provides the most complete picture for airline revenue management.
            </p>
          </div>
        </div>
      )}

      {/* D2 EVALUATION */}
      {tab==='Evaluation' && (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div style={{background:'white', borderRadius:'1rem', border:'1px solid #e2e8f0', padding:'1.5rem'}}>
            <h3 style={{fontSize:'0.875rem', fontWeight:'700', color:'#1e293b', marginBottom:'1rem'}}>D2 — Critical evaluation of predictive analytics</h3>

            {[
              {
                title:'Forecast confidence',
                icon:'📊',
                color:'#2563eb',
                bg:'#eff6ff',
                content:`The exponential smoothing model demonstrates moderate-to-high confidence for 1-month ahead forecasts, supported by an R² of ${r_squared} in the regression analysis. However, confidence diminishes for 2–3 month projections due to compounding uncertainty. The MAPE of ${accuracy?.mape}% indicates the model's average prediction error — acceptable for operational planning but insufficient for capital investment decisions without additional validation data.`,
              },
              {
                title:'Data quality limitations',
                icon:'⚠️',
                color:'#d97706',
                bg:'#fefce8',
                content:`Several data quality issues may limit forecast accuracy. First, the dataset spans a limited time window (14 months), which is insufficient to capture multi-year seasonal cycles in airline demand. Second, seeded data may not reflect real-world booking behaviour patterns such as holiday spikes, geopolitical disruptions, or fuel price impacts. Third, the absence of external variables (GDP, competitor pricing, marketing spend) means the model cannot account for macro-economic shifts that significantly affect airline revenue.`,
              },
              {
                title:'Responsible business use',
                icon:'✅',
                color:'#059669',
                bg:'#f0fdf4',
                content:`SkyJet management should treat these forecasts as indicative guidance rather than definitive projections. Recommended use cases include: (1) capacity planning — using regression to justify deploying larger aircraft on high-revenue routes; (2) budget setting — applying exponential smoothing forecasts as baseline revenue targets with ±15% confidence intervals; (3) dynamic pricing — monitoring moving average deviations to trigger promotional fare adjustments. Forecasts should be reviewed monthly and recalibrated as new booking data becomes available. Critical business decisions (fleet acquisition, route suspension) should incorporate qualitative market research alongside quantitative forecasts.`,
              },
            ].map(section=>(
              <div key={section.title} style={{background:section.bg, borderRadius:'0.875rem', border:`1px solid ${section.color}33`, padding:'1.25rem', marginBottom:'1rem'}}>
                <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px'}}>
                  <span style={{fontSize:'1.25rem'}}>{section.icon}</span>
                  <h4 style={{fontSize:'0.875rem', fontWeight:'700', color:section.color}}>{section.title}</h4>
                </div>
                <p style={{fontSize:'0.875rem', color:'#475569', lineHeight:'1.7'}}>{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
