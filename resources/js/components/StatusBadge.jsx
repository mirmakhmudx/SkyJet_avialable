const styles = {
  scheduled:  { bg:'#eff6ff', color:'#2563eb', dot:'#2563eb' },
  boarding:   { bg:'#f5f3ff', color:'#7c3aed', dot:'#7c3aed' },
  departed:   { bg:'#f8fafc', color:'#475569', dot:'#94a3b8' },
  arrived:    { bg:'#f0fdf4', color:'#16a34a', dot:'#16a34a' },
  delayed:    { bg:'#fffbeb', color:'#d97706', dot:'#d97706' },
  cancelled:  { bg:'#fef2f2', color:'#dc2626', dot:'#dc2626' },
  confirmed:  { bg:'#f0fdf4', color:'#16a34a', dot:'#16a34a' },
  pending:    { bg:'#fffbeb', color:'#d97706', dot:'#d97706' },
  checked_in: { bg:'#eff6ff', color:'#2563eb', dot:'#2563eb' },
  boarded:    { bg:'#f5f3ff', color:'#7c3aed', dot:'#7c3aed' },
  active:     { bg:'#f0fdf4', color:'#16a34a', dot:'#16a34a' },
  maintenance:{ bg:'#fffbeb', color:'#d97706', dot:'#d97706' },
  reserve:    { bg:'#f8fafc', color:'#475569', dot:'#94a3b8' },
  platinum:   { bg:'#faf5ff', color:'#7c3aed', dot:'#7c3aed' },
  gold:       { bg:'#fefce8', color:'#ca8a04', dot:'#ca8a04' },
  silver:     { bg:'#f8fafc', color:'#475569', dot:'#94a3b8' },
  none:       { bg:'#f8fafc', color:'#94a3b8', dot:'#cbd5e1' },
  economy:    { bg:'#eff6ff', color:'#2563eb', dot:'#2563eb' },
  business:   { bg:'#f5f3ff', color:'#7c3aed', dot:'#7c3aed' },
  first:      { bg:'#fefce8', color:'#ca8a04', dot:'#ca8a04' },
};

export default function StatusBadge({ status }) {
  const s = styles[status] ?? { bg:'#f8fafc', color:'#64748b', dot:'#94a3b8' };
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:'5px',
      background: s.bg, color: s.color,
      padding:'3px 10px', borderRadius:'9999px',
      fontSize:'0.72rem', fontWeight:'600', letterSpacing:'0.02em',
      textTransform:'capitalize', whiteSpace:'nowrap',
    }}>
      <span style={{width:'6px', height:'6px', borderRadius:'50%', background: s.dot, flexShrink:0}}/>
      {status?.replace(/_/g,' ')}
    </span>
  );
}
