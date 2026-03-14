import { Card, StatCard, ProgressBar, Badge } from '../components/ui';
import Icon from '../components/ui/Icon';
import { PROJECTS, INVOICES, MONTHLY_REVENUE } from '../data/mockData';
import './pages.css';

function RevenueChart() {
  const max = Math.max(...MONTHLY_REVENUE.map(d => d.value));
  return (
    <Card>
      <div className="section-header">
        <span className="section-title serif">Revenue</span>
        <Badge variant="green">
          <Icon name="trending" size={10} color="var(--teal)" /> +18% vs last month
        </Badge>
      </div>

      <div className="bar-chart">
        {MONTHLY_REVENUE.map((d, i) => {
          const isLatest = i === MONTHLY_REVENUE.length - 1;
          return (
            <div key={i} className="bar-col">
              <div
                className="bar-rect"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  background: isLatest
                    ? 'var(--ink)'
                    : `hsl(160, 15%, ${82 - i * 4}%)`,
                }}
              />
              <span className="bar-label">{d.month}</span>
            </div>
          );
        })}
      </div>

      <div className="chart-footer">
        <div>
          <div className="chart-footer-label">March</div>
          <div className="chart-footer-value serif">$7,600</div>
        </div>
        <div>
          <div className="chart-footer-label">February</div>
          <div className="chart-footer-value serif" style={{ color: 'var(--ink3)' }}>$11,200</div>
        </div>
      </div>
    </Card>
  );
}

function ActivityFeed() {
  const items = [
    { icon: 'check',  bg: 'var(--teal-lt)',  color: 'var(--teal)',  text: 'INV-022 paid — Arlo & Partners', time: '2h ago' },
    { icon: 'file',   bg: 'var(--blue-lt)',  color: 'var(--blue)',  text: 'Invoice sent to Volta Digital',   time: '5h ago' },
    { icon: 'folder', bg: 'var(--amber-lt)', color: 'var(--amber)', text: 'Brand project due in 3 days',     time: '1d ago' },
    { icon: 'users',  bg: 'var(--sand2)',    color: 'var(--ink3)',  text: 'Frost Creative added as client',  time: '2d ago' },
  ];
  return (
    <Card>
      <div className="section-header">
        <span className="section-title serif">Activity</span>
      </div>
      <div className="activity-list">
        {items.map((item, i) => (
          <div key={i} className="activity-item">
            <div className="activity-icon" style={{ background: item.bg }}>
              <Icon name={item.icon} size={13} color={item.color} />
            </div>
            <div>
              <div className="activity-text">{item.text}</div>
              <div className="activity-time">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ActiveProjects() {
  const active = PROJECTS.filter(p => p.status === 'active');
  return (
    <Card>
      <div className="section-header">
        <span className="section-title serif">Active Projects</span>
      </div>
      {active.map(p => (
        <div key={p.id} className="project-row">
          <div className="project-row-head">
            <span className="project-row-name">{p.name}</span>
            <span className="project-row-due">due {p.dueDate}</span>
          </div>
          <div className="project-row-client">{p.client}</div>
          <ProgressBar value={p.spent} max={p.budget} />
          <div className="project-row-money">${p.spent.toLocaleString()} of ${p.budget.toLocaleString()}</div>
        </div>
      ))}
    </Card>
  );
}

function InvoiceSummary() {
  const statusVariant = s => s === 'paid' ? 'green' : s === 'overdue' ? 'red' : s === 'sent' ? 'blue' : 'muted';
  return (
    <Card>
      <div className="section-header">
        <span className="section-title serif">Invoices</span>
      </div>
      {INVOICES.slice(0, 4).map(inv => (
        <div key={inv.id} className="invoice-row">
          <div>
            <div className="invoice-row-id">{inv.id}</div>
            <div className="invoice-row-client">{inv.client}</div>
          </div>
          <div className="invoice-row-right">
            <div className="invoice-row-amount serif">${inv.amount.toLocaleString()}</div>
            <Badge variant={statusVariant(inv.status)}>{inv.status}</Badge>
          </div>
        </div>
      ))}
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="page-content">
      {/* KPI Row */}
      <div className="grid-4">
        <StatCard label="Total earned"    value="$42,950" sub="All time"         valueColor="var(--ink)"   className="animate-in-1" />
        <StatCard label="Active projects" value="4"       sub="2 due this week"  valueColor="var(--teal)"  className="animate-in-2" />
        <StatCard label="Unpaid"          value="$9,200"  sub="3 outstanding"    valueColor="var(--amber)" className="animate-in-3" />
        <StatCard label="Overdue"         value="$3,200"  sub="1 invoice"        valueColor="var(--red)"   className="animate-in-4" />
      </div>

      {/* Charts Row */}
      <div className="two-col-wide animate-in-2">
        <RevenueChart />
        <ActivityFeed />
      </div>

      {/* Bottom Row */}
      <div className="grid-2 animate-in-3">
        <ActiveProjects />
        <InvoiceSummary />
      </div>
    </div>
  );
}
