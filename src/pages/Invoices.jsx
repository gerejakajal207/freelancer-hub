import { useState } from 'react';
import { Card, StatCard, Button, Badge, Modal, Input, Select } from '../components/ui';
import Icon from '../components/ui/Icon';
import { INVOICES, CLIENTS, PROJECTS } from '../data/mockData';
import './pages.css';

const STATUS_VARIANT = { paid: 'green', overdue: 'red', sent: 'blue', draft: 'muted' };

function NewInvoiceModal({ onClose }) {
  return (
    <Modal title="Create invoice" onClose={onClose} maxWidth={520}>
      <div className="form-stack">
        <div className="form-grid-2">
          <Select label="Client">
            {CLIENTS.map(c => <option key={c.id}>{c.name}</option>)}
          </Select>
          <Select label="Project">
            {PROJECTS.map(p => <option key={p.id}>{p.name}</option>)}
          </Select>
          <Input label="Issue date" type="date" />
          <Input label="Due date"   type="date" />
        </div>

        <div>
          <div className="field-label">Line items</div>
          <div className="line-items-box">
            <div className="line-items-header">
              {['Description', 'Qty', 'Rate'].map(h => <span key={h}>{h}</span>)}
            </div>
            <div className="line-items-row">
              <input className="field-input" placeholder="Service description" />
              <input className="field-input" type="number" placeholder="1" />
              <input className="field-input" type="number" placeholder="0" />
            </div>
          </div>
          <Button variant="ghost" size="sm" style={{ marginTop: 6, color: 'var(--ink4)' }}>
            <Icon name="plus" size={11} /> Add line
          </Button>
          
        </div>

        <div className="form-grid-2">
          <Input label="Tax (%)" type="number" placeholder="0" />
          <Input label="Notes"   placeholder="Payment terms…" />
        </div>
      </div>

      <div className="modal-footer">
        <Button variant="outline" onClick={onClose}>Save draft</Button>
        <Button variant="dark"    onClick={onClose}>
          <Icon name="send" size={13} color="#fff" /> Send
        </Button>
      </div>
    </Modal>
  );
}

function InvoicePreview({ invoice, onClose }) {
  return (
    <div className="animate-in">
      <div className="preview-header">
        <span className="preview-label">Preview</span>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <Icon name="x" size={14} />
        </Button>
      </div>

      <div className="invoice-paper">
        <div className="invoice-paper-head">
          <div>
            <div className="invoice-from-name serif">FreelanceOS</div>
            <div className="invoice-from-detail">Alex Johnson<br />alex@freelanceos.io</div>
          </div>
          <div className="invoice-paper-meta">
            <div className="invoice-id serif">{invoice.id}</div>
            <div className="invoice-dates">Issued {invoice.issued}<br />Due {invoice.due}</div>
          </div>
        </div>

        <div className="invoice-bill-to">
          <div className="invoice-bill-label">Bill to</div>
          <div className="invoice-bill-name">{invoice.client}</div>
        </div>

        <table className="invoice-items-table">
          <thead>
            <tr>{['Description', 'Qty', 'Rate', 'Total'].map(h => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {invoice.items.map((item, i) => (
              <tr key={i}>
                <td>{item.desc}</td>
                <td>{item.qty}</td>
                <td>${item.rate.toLocaleString()}</td>
                <td className="invoice-item-total">${(item.qty * item.rate).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-total-row">
          <div className="invoice-total-label">Total due</div>
          <div className="invoice-total-amount serif">${invoice.amount.toLocaleString()}</div>
        </div>
      </div>

      <div className="preview-actions">
        <Button variant="outline" style={{ flex: 1, justifyContent: 'center' }}>
          <Icon name="download" size={13} /> PDF
        </Button>
        <Button variant="dark" style={{ flex: 1, justifyContent: 'center' }}>
          <Icon name="send" size={13} color="#fff" /> Send
        </Button>
      </div>
    </div>
  );
}

export default function InvoicesPage({ openModal, clearModal }) {
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useState(() => { if (openModal) { setShowModal(true); clearModal(); } });

  const handleRowClick = inv => setSelected(selected?.id === inv.id ? null : inv);

  return (
    <div className="page-content">
      {/* Summary stats */}
      <div className="grid-4 animate-in-1">
        <StatCard label="Outstanding" value="$9,200" valueColor="var(--amber)" />
        <StatCard label="Overdue"     value="$3,200" valueColor="var(--red)"   />
        <StatCard label="Paid (Mar)"  value="$7,200" valueColor="var(--teal)"  />
        <StatCard label="Draft"       value="$1,800" valueColor="var(--ink3)"  />
      </div>

      {/* Table + Preview */}
      <div className={`invoices-layout ${selected ? 'invoices-layout-split' : ''} animate-in-2`}>
        <Card padding={false}>
          <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice</th><th>Client</th><th>Amount</th>
                <th className="hide-mobile">Issued</th><th className="hide-mobile">Due</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map(inv => (
                <tr
                  key={inv.id}
                  onClick={() => handleRowClick(inv)}
                  style={{ cursor: 'pointer' }}
                  className={selected?.id === inv.id ? 'row-selected' : ''}
                >
                  <td className="td-strong invoice-id-cell">{inv.id}</td>
                  <td className="td-strong">{inv.client}</td>
                  <td className="td-amount serif">${inv.amount.toLocaleString()}</td>
                  <td>{inv.issued}</td>
                  <td>{inv.due}</td>
                  <td><Badge variant={STATUS_VARIANT[inv.status]}>{inv.status}</Badge></td>
                  <td onClick={e => e.stopPropagation()}>
                    <div style={{ display: 'flex', gap: 3 }}>
                      <Button variant="ghost" size="sm"><Icon name="download" size={13} /></Button>
                      <Button variant="ghost" size="sm"><Icon name="send"     size={13} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </Card>

        {selected && (
          <InvoicePreview invoice={selected} onClose={() => setSelected(null)} />
        )}
      </div>

      {showModal && <NewInvoiceModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
