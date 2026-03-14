import { Card, StatCard } from '../components/ui';
import Icon from '../components/ui/Icon';
import { MONTHLY_REVENUE } from '../data/mockData';
import './pages.css';

const CLIENT_EARNINGS = [
  { name: 'Pebble & Co.',    total: 21000, pct: 49 },
  { name: 'Meridian Studio', total: 14200, pct: 33 },
  { name: 'Volta Digital',   total: 8750,  pct: 20 },
  { name: 'Arlo & Partners', total: 9600,  pct: 22 },
  { name: 'Frost Creative',  total: 3200,  pct: 7  },
];

function RevenueBarChart() {
  const max = Math.max(...MONTHLY_REVENUE.map(d => d.value));
  return (
    <Card>
      <div className="section-header">
        <span className="section-title serif">Monthly Revenue</span>
      </div>
      <div className="bar-chart" style={{ height: 130 }}>
        {MONTHLY_REVENUE.map((d, i) => {
          const isLatest = i === MONTHLY_REVENUE.length - 1;
          return (
            <div key={i} className="bar-col">
              {isLatest && (
                <span className="bar-value-label">${(d.value / 1000).toFixed(1)}k</span>
              )}
              <div
                className="bar-rect"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  background: isLatest ? 'var(--ink)' : `hsl(160, 15%, ${82 - i * 4}%)`,
                }}
              />
              <span className="bar-label">{d.month}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function ClientBreakdown() {
  return (
    <Card>
      <div className="section-header">
        <span className="section-title serif">By Client</span>
      </div>
      {CLIENT_EARNINGS.map(c => (
        <div key={c.name} className="client-breakdown-row">
          <div className="client-breakdown-head">
            <span>{c.name}</span>
            <span className="serif">${c.total.toLocaleString()}</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${c.pct}%` }} />
          </div>
        </div>
      ))}
    </Card>
  );
}

function InsightCard({ title, value, sub, icon }) {
  return (
    <Card>
      <div className="insight-card">
        <div className="insight-icon">
          <Icon name={icon} size={17} color="var(--ink2)" />
        </div>
        <div>
          <div className="insight-title">{title}</div>
          <div className="insight-value serif">{value}</div>
          <div className="insight-sub">{sub}</div>
        </div>
      </div>
    </Card>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="page-content">
      <div className="grid-4 animate-in-1">
        <StatCard label="YTD revenue"    value="$42,950" />
        <StatCard label="Avg project"    value="$7,158"  />
        <StatCard label="Billable hours" value="246 hrs" />
        <StatCard label="Avg payment"    value="12 days" />
      </div>

      <div className="two-col-wide animate-in-2">
        <RevenueBarChart />
        <ClientBreakdown />
      </div>

      <div className="grid-3 animate-in-3">
        <InsightCard title="Top service"   value="UI/UX Design" sub="48% of revenue"       icon="star"   />
        <InsightCard title="Hourly rate"   value="$150 / hr"    sub="avg across projects"  icon="dollar" />
        <InsightCard title="Invoice speed" value="12 days"      sub="avg time to payment"  icon="clock"  />
      </div>
    </div>
  );
}
