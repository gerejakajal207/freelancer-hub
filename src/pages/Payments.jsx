// ── Payments ──────────────────────────────────────────────────────────────
import { Card, StatCard, Badge, Button } from '../components/ui';
import Icon from '../components/ui/Icon';
import { PAYMENTS } from '../data/mockData';

export function PaymentsPage() {
  return (
    <div className="page-content">
      <div className="grid-3 animate-in-1">
        <StatCard label="Total received" value="$42,950" sub="All time"    />
        <StatCard label="March 2025"     value="$7,200"  sub="This month"  valueColor="var(--teal)"  />
        <StatCard label="Awaiting"       value="$9,200"  sub="3 invoices"  valueColor="var(--amber)" />
      </div>

      <Card padding={false} className="animate-in-2">
        <div className="table-toolbar">
          <span className="section-title serif">Payment history</span>
          <select className="field-input field-select toolbar-select">
            <option>All time</option>
            <option>This month</option>
            <option>Last month</option>
          </select>
        </div>
        <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr><th>Client</th><th>Invoice</th><th>Amount</th><th className="hide-mobile">Date</th><th className="hide-mobile">Method</th><th>Status</th></tr>
          </thead>
          <tbody>
            {PAYMENTS.map(p => (
              <tr key={p.id}>
                <td className="td-strong">{p.client}</td>
                <td className="td-invoice-id">{p.invoice}</td>
                <td className="td-amount serif">${p.amount.toLocaleString()}</td>
                <td>{p.date}</td>
                <td>{p.method}</td>
                <td>
                  <Badge variant="green">
                    <Icon name="check" size={10} color="var(--teal)" /> Received
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </Card>
    </div>
  );
}
