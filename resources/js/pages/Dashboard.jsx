import { BarChart,Bar,LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer } from 'recharts';
import StatsCard from '../components/StatsCard';
import StatusBadge from '../components/StatusBadge';

export default function Dashboard({stats,monthly_revenue,top_routes,live_flights,fleet_status}) {
  const maxB = Math.max(...(top_routes?.map(r=>r.bookings)??[1]));
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatsCard label="Flights today"  value={stats.flights_today}                        change="+8 vs yesterday"/>
        <StatsCard label="Passengers"     value={stats.passengers_today?.toLocaleString()}   change="+3.2%"/>
        <StatsCard label="On-time rate"   value={`${stats.on_time_rate}%`}                   change="-1.1%" changeType="down"/>
        <StatsCard label="Revenue today"  value={`$${(stats.revenue_today/1000).toFixed(0)}K`} change="+12.5%"/>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="card col-span-3">
          <div className="flex justify-between items-center mb-4"><h2 className="text-sm font-semibold text-gray-900">Monthly revenue</h2><span className="text-xs text-gray-400">Last 12 months</span></div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthly_revenue} margin={{top:0,right:0,left:0,bottom:0}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11}} tickLine={false} axisLine={false}/>
              <YAxis tick={{fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v=>`$${v}K`}/>
              <Tooltip formatter={v=>[`$${v}K`,'Revenue']}/>
              <Bar dataKey="revenue" fill="#2563EB" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card col-span-2">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Top routes <span className="text-gray-400 font-normal">by bookings</span></h2>
          <div className="space-y-3">
            {top_routes?.map(r=>(
              <div key={r.route} className="flex items-center gap-3">
                <span className="text-xs font-medium text-gray-700 w-20 flex-shrink-0">{r.route}</span>
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{width:`${(r.bookings/maxB)*100}%`}}/></div>
                <span className="text-xs text-gray-500 w-8 text-right">{r.bookings}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="card col-span-3">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Live departures</h2>
          <table className="w-full text-sm">
            <thead><tr className="text-xs text-gray-500 border-b border-gray-100">{'Flight,Route,Departs,Gate,Status'.split(',').map(h=><th key={h} className="text-left pb-2 font-medium">{h}</th>)}</tr></thead>
            <tbody>{live_flights?.map(f=><tr key={f.id} className="table-row"><td className="py-2.5 font-medium text-gray-900">{f.number}</td><td className="py-2.5 text-gray-600">{f.origin}→{f.destination}</td><td className="py-2.5 text-gray-600">{f.departure}</td><td className="py-2.5 text-gray-600">{f.terminal}{f.gate}</td><td className="py-2.5"><StatusBadge status={f.status}/></td></tr>)}</tbody>
          </table>
        </div>
        <div className="card col-span-2">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Fleet status</h2>
          {fleet_status?.map(f=>(
            <div key={f.status} className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2"><div className={`w-2 h-2 rounded-full ${f.status==='active'?'bg-green-500':f.status==='maintenance'?'bg-amber-500':'bg-gray-400'}`}/><span className="text-sm capitalize text-gray-700">{f.status}</span></div>
              <span className="text-sm font-semibold text-gray-900">{f.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
