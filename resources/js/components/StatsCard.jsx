export default function StatsCard({label,value,sub,change,changeType='up'}) {
  return (
    <div className="stat-card">
      <div className="text-xs text-gray-500 mb-1.5">{label}</div>
      <div className="text-2xl font-semibold text-gray-900">{value}</div>
      {sub    && <div className="text-xs text-gray-400 mt-1">{sub}</div>}
      {change && <div className={`text-xs mt-1 font-medium ${changeType==='up'?'text-green-600':'text-red-500'}`}>{changeType==='up'?'↑':'↓'} {change}</div>}
    </div>
  );
}
