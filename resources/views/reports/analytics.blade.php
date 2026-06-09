<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: DejaVu Sans, sans-serif; font-size:11px; color:#1e293b; background:#fff; }
  .header { background:linear-gradient(135deg,#1e3a5f,#2563eb); color:white; padding:24px 32px; }
  .header h1 { font-size:22px; font-weight:bold; margin-bottom:4px; }
  .header p  { font-size:11px; opacity:0.8; }
  .header .meta { margin-top:12px; display:flex; gap:24px; }
  .header .meta span { font-size:10px; opacity:0.7; }
  .header .meta strong { font-size:12px; }
  .content { padding:24px 32px; }
  .section { margin-bottom:24px; }
  .section-title { font-size:13px; font-weight:bold; color:#1e293b; border-bottom:2px solid #2563eb; padding-bottom:6px; margin-bottom:12px; }
  .metrics { display:flex; gap:12px; margin-bottom:20px; }
  .metric { flex:1; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px; text-align:center; }
  .metric .val { font-size:22px; font-weight:bold; color:#2563eb; }
  .metric .lbl { font-size:9px; color:#64748b; margin-top:2px; text-transform:uppercase; letter-spacing:0.05em; }
  table { width:100%; border-collapse:collapse; font-size:10px; }
  th { background:#f1f5f9; padding:8px 10px; text-align:left; font-size:9px; font-weight:bold; color:#64748b; text-transform:uppercase; letter-spacing:0.05em; border-bottom:1px solid #e2e8f0; }
  td { padding:7px 10px; border-bottom:1px solid #f1f5f9; color:#475569; }
  tr:last-child td { border-bottom:none; }
  .stat-table { display:flex; gap:16px; }
  .stat-col { flex:1; }
  .stat-row { display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #f1f5f9; }
  .stat-key { color:#64748b; font-size:10px; }
  .stat-val { font-weight:bold; color:#1e293b; font-size:10px; }
  .badge { display:inline-block; padding:2px 8px; border-radius:20px; font-size:9px; font-weight:bold; }
  .badge-eco  { background:#dbeafe; color:#2563eb; }
  .badge-bus  { background:#ede9fe; color:#7c3aed; }
  .badge-fst  { background:#fef9c3; color:#ca8a04; }
  .footer { position:fixed; bottom:0; left:0; right:0; padding:10px 32px; background:#f8fafc; border-top:1px solid #e2e8f0; display:flex; justify-content:space-between; font-size:9px; color:#94a3b8; }
  .highlight { background:#eff6ff; border-left:3px solid #2563eb; padding:8px 12px; border-radius:0 6px 6px 0; margin-bottom:8px; font-size:10px; color:#1e40af; }
  .page-break { page-break-after:always; }
</style>
</head>
<body>

<!-- HEADER -->
<div class="header">
  <div style="display:flex; justify-content:space-between; align-items:flex-start;">
    <div>
      <div style="font-size:14px; font-weight:bold; margin-bottom:4px;">✈ SkyJet Analytics System</div>
      <h1>{{ $label }}</h1>
      <p>Business Intelligence Report — Data Analytics Unit 12</p>
    </div>
    <div style="text-align:right; font-size:10px; opacity:0.8;">
      <div>Generated: {{ $generated }}</div>
      <div style="margin-top:4px;">Report type: {{ ucfirst($type) }}</div>
    </div>
  </div>
</div>

<div class="content">

  <!-- KPI METRICS -->
  <div class="section">
    <div class="section-title">Key Performance Indicators</div>
    <table>
      <tr>
        <td style="width:16%; text-align:center; padding:12px; background:#eff6ff; border-radius:8px; border:1px solid #bfdbfe;">
          <div style="font-size:20px; font-weight:bold; color:#2563eb;">{{ $bookings }}</div>
          <div style="font-size:9px; color:#64748b; margin-top:2px;">BOOKINGS</div>
        </td>
        <td style="width:4%;"></td>
        <td style="width:16%; text-align:center; padding:12px; background:#f0fdf4; border-radius:8px; border:1px solid #bbf7d0;">
          <div style="font-size:20px; font-weight:bold; color:#059669;">${{ number_format($revenue,0) }}</div>
          <div style="font-size:9px; color:#64748b; margin-top:2px;">REVENUE</div>
        </td>
        <td style="width:4%;"></td>
        <td style="width:16%; text-align:center; padding:12px; background:#f5f3ff; border-radius:8px; border:1px solid #ddd6fe;">
          <div style="font-size:20px; font-weight:bold; color:#7c3aed;">{{ $flights }}</div>
          <div style="font-size:9px; color:#64748b; margin-top:2px;">FLIGHTS</div>
        </td>
        <td style="width:4%;"></td>
        <td style="width:16%; text-align:center; padding:12px; background:#fefce8; border-radius:8px; border:1px solid #fde68a;">
          <div style="font-size:20px; font-weight:bold; color:#ca8a04;">{{ $passengers }}</div>
          <div style="font-size:9px; color:#64748b; margin-top:2px;">PASSENGERS</div>
        </td>
        <td style="width:4%;"></td>
        <td style="width:16%; text-align:center; padding:12px; background:#fef2f2; border-radius:8px; border:1px solid #fecaca;">
          <div style="font-size:20px; font-weight:bold; color:#dc2626;">{{ $cancelled }}</div>
          <div style="font-size:9px; color:#64748b; margin-top:2px;">CANCELLED</div>
        </td>
      </tr>
    </table>
  </div>

  <!-- DESCRIPTIVE STATS -->
  <div class="section">
    <div class="section-title">Descriptive Statistics — Fare Analysis</div>
    <div class="highlight">
      Statistical analysis of {{ $bookings }} confirmed bookings. Mean fare (${{ $stats['mean'] }}) exceeds median (${{ $stats['median'] }}), indicating right-skewed distribution with high-value outliers.
    </div>
    <table>
      <thead>
        <tr>
          <th>Statistic</th><th>Value</th><th>Category</th><th>Interpretation</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Mean</td><td><strong>${{ $stats['mean'] }}</strong></td><td>Central tendency</td><td>Average fare across all confirmed bookings</td></tr>
        <tr><td>Median</td><td><strong>${{ $stats['median'] }}</strong></td><td>Central tendency</td><td>Middle value; robust to outlier influence</td></tr>
        <tr><td>Std deviation</td><td><strong>${{ $stats['std_dev'] }}</strong></td><td>Dispersion</td><td>Typical deviation from mean fare</td></tr>
        <tr><td>Q1 (25th percentile)</td><td><strong>${{ $stats['q1'] }}</strong></td><td>Position</td><td>25% of bookings cost less than this</td></tr>
        <tr><td>Q3 (75th percentile)</td><td><strong>${{ $stats['q3'] }}</strong></td><td>Position</td><td>75% of bookings cost less than this</td></tr>
        <tr><td>IQR</td><td><strong>${{ $stats['iqr'] }}</strong></td><td>Position</td><td>Spread of middle 50% of fares</td></tr>
        <tr><td>Min</td><td><strong>${{ $stats['min'] }}</strong></td><td>Range</td><td>Cheapest booking in period</td></tr>
        <tr><td>Max</td><td><strong>${{ $stats['max'] }}</strong></td><td>Range</td><td>Most expensive booking in period</td></tr>
      </tbody>
    </table>
  </div>

  <!-- BOOKINGS BY CLASS -->
  <div class="section">
    <div class="section-title">Revenue by Booking Class</div>
    <table>
      <thead>
        <tr><th>Class</th><th>Bookings</th><th>Revenue</th><th>Avg fare</th><th>Share</th></tr>
      </thead>
      <tbody>
        @foreach($by_class as $class => $data)
        <tr>
          <td>
            <span class="badge badge-{{ substr($class,0,3) }}">{{ ucfirst($class) }}</span>
          </td>
          <td><strong>{{ $data['count'] }}</strong></td>
          <td><strong>${{ number_format($data['revenue'],2) }}</strong></td>
          <td>${{ $data['count']>0 ? number_format($data['revenue']/$data['count'],2) : '0.00' }}</td>
          <td>{{ $bookings>0 ? round($data['count']/$bookings*100,1) : 0 }}%</td>
        </tr>
        @endforeach
      </tbody>
    </table>
  </div>

  <!-- TOP ROUTES -->
  <div class="section">
    <div class="section-title">Top 5 Routes by Revenue</div>
    <table>
      <thead>
        <tr><th>#</th><th>Route</th><th>Bookings</th><th>Revenue</th><th>Avg per booking</th></tr>
      </thead>
      <tbody>
        @foreach($top_routes as $route => $data)
        <tr>
          <td>{{ $loop->iteration }}</td>
          <td><strong>{{ $route }}</strong></td>
          <td>{{ $data['count'] }}</td>
          <td><strong>${{ number_format($data['revenue'],2) }}</strong></td>
          <td>${{ $data['count']>0 ? number_format($data['revenue']/$data['count'],2) : '0' }}</td>
        </tr>
        @endforeach
      </tbody>
    </table>
  </div>

  <!-- RECENT BOOKINGS -->
  <div class="section">
    <div class="section-title">Recent Bookings (up to 20)</div>
    <table>
      <thead>
        <tr><th>PNR</th><th>Passenger</th><th>Flight</th><th>Route</th><th>Class</th><th>Total</th><th>Status</th></tr>
      </thead>
      <tbody>
        @foreach($recent_bookings as $b)
        <tr>
          <td style="font-family:monospace; font-weight:bold; color:#2563eb;">{{ $b->pnr }}</td>
          <td>{{ $b->passenger->full_name }}</td>
          <td>{{ $b->flight->flight_number }}</td>
          <td>{{ $b->flight->route->origin->code }} → {{ $b->flight->route->destination->code }}</td>
          <td><span class="badge badge-{{ substr($b->class,0,3) }}">{{ ucfirst($b->class) }}</span></td>
          <td><strong>${{ number_format($b->total,2) }}</strong></td>
          <td>{{ ucfirst($b->status) }}</td>
        </tr>
        @endforeach
      </tbody>
    </table>
  </div>

</div>

<!-- FOOTER -->
<div class="footer">
  <span>SkyJet Analytics System — Confidential Business Report</span>
  <span>{{ $label }} | Generated {{ $generated }}</span>
  <span>Unit 12: Data Analytics</span>
</div>

</body>
</html>
