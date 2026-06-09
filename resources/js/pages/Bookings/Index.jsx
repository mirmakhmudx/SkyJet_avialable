import { router } from '@inertiajs/react';
import { useState } from 'react';
import axios from 'axios';
import StatusBadge from '../../components/StatusBadge';

export default function BookingsIndex({bookings,filters}) {
  const [pnr,setPnr]=useState('');
  const [result,setResult]=useState(null);
  const [loading,setLoading]=useState(false);
  const [tab,setTab]=useState('search');
  const lookup=async()=>{if(!pnr.trim())return;setLoading(true);try{const r=await axios.get('/bookings/search',{params:{pnr:pnr.trim().toUpperCase()}});setResult(r.data.booking);}finally{setLoading(false);}};
  return (
    <div className="space-y-4">
      <div className="flex border-b border-gray-200">
        {['search','list'].map(t=><button key={t} onClick={()=>setTab(t)} className={`px-5 py-2.5 text-sm font-medium border-b-2 transition-colors ${tab===t?'border-blue-600 text-blue-700':'border-transparent text-gray-500 hover:text-gray-700'}`}>{t==='search'?'PNR Lookup':'All Bookings'}</button>)}
      </div>
      {tab==='search'&&(
        <div className="max-w-lg">
          <div className="flex gap-3 mb-6">
            <input value={pnr} onChange={e=>setPnr(e.target.value)} onKeyDown={e=>e.key==='Enter'&&lookup()} className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter PNR code..."/>
            <button onClick={lookup} disabled={loading} className="btn-primary">{loading?'Searching...':'Search'}</button>
          </div>
          {result===null&&pnr&&!loading&&<div className="card text-center text-gray-400 py-8">No booking found for <strong>{pnr.toUpperCase()}</strong></div>}
          {result&&(
            <div className="card space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-sm font-semibold text-blue-700">{result.initials}</div>
                <div className="flex-1"><div className="font-semibold text-gray-900">{result.passenger}</div><div className="text-xs text-gray-500">{result.email}</div></div>
                <StatusBadge status={result.status}/>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-3 text-sm">
                {[['PNR',result.pnr],['Flight',result.flight],['Route',`${result.origin}→${result.destination}`],['Class',result.class],['Seat',result.seat??'—'],['Total',`$${result.total}`],['Baggage',result.baggage],['Loyalty',result.loyalty]].map(([k,v])=>(
                  <div key={k}><div className="text-gray-400 text-xs">{k}</div><div className="font-medium text-gray-800 capitalize">{v}</div></div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {tab==='list'&&(
        <>
          <div className="card p-0 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200"><tr>{'PNR,Passenger,Flight,Route,Class,Total,Status'.split(',').map(h=><th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.data?.map(b=>(
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-blue-700">{b.pnr}</td>
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-700">{b.initials}</div><span className="text-xs font-medium">{b.passenger}</span></div></td>
                    <td className="px-4 py-3 font-medium">{b.flight}</td>
                    <td className="px-4 py-3 text-gray-600">{b.origin}→{b.destination}</td>
                    <td className="px-4 py-3"><StatusBadge status={b.class}/></td>
                    <td className="px-4 py-3 font-semibold">${Number(b.total).toFixed(2)}</td>
                    <td className="px-4 py-3"><StatusBadge status={b.status}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>{bookings.total} bookings</span>
            <div className="flex gap-2">
              {bookings.prev_page_url&&<button onClick={()=>router.get(bookings.prev_page_url)} className="btn-secondary">← Prev</button>}
              {bookings.next_page_url&&<button onClick={()=>router.get(bookings.next_page_url)} className="btn-secondary">Next →</button>}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
