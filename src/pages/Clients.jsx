import { useState } from 'react';
import { Card, Button, Badge, Avatar, Modal, Input, Textarea, Select, SearchInput } from '../components/ui';
import Icon from '../components/ui/Icon';
import { CLIENTS } from '../data/mockData';
import './pages.css';

function ClientForm({ client, onClose }) {
  const [form, setForm] = useState(client || { name: '', email: '', phone: '', location: '', notes: '' });
  const update = field => e => setForm({ ...form, [field]: e.target.value });

  return (
    <Modal title={client ? 'Edit client' : 'Add client'} onClose={onClose}>
      <div className="form-grid-2">
        <Input label="Name"     placeholder="Studio or person" value={form.name}     onChange={update('name')} />
        <Input label="Email"    type="email"                   value={form.email}    onChange={update('email')} />
        <Input label="Phone"                                   value={form.phone}    onChange={update('phone')} />
        <Input label="Location" placeholder="City, Country"   value={form.location} onChange={update('location')} />
      </div>
      <div style={{ marginTop: 14 }}>
        <Textarea label="Notes" placeholder="Anything useful about this client…" value={form.notes} onChange={update('notes')} />
      </div>
      <div className="modal-footer">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button variant="dark"    onClick={onClose}>Save</Button>
      </div>
    </Modal>
  );
}

function ClientCard({ client, onEdit }) {
  return (
    <Card>
      <div className="client-card-header">
        <div className="client-card-identity">
          <Avatar initials={client.initials} hue={client.hue} size={40} />
          <div>
            <div className="client-name">{client.name}</div>
            <div className="client-location">{client.location}</div>
          </div>
        </div>
        <Badge variant={client.status === 'active' ? 'green' : 'muted'}>{client.status}</Badge>
      </div>

      <hr className="divider" />

      <div className="client-contact">
        <div className="contact-row"><Icon name="mail"  size={12} color="var(--ink4)" />{client.email}</div>
        <div className="contact-row"><Icon name="phone" size={12} color="var(--ink4)" />{client.phone}</div>
      </div>

      <hr className="divider" />

      <div className="client-card-footer">
        <div className="client-stats">
          <div className="client-stat">
            <div className="client-stat-label">Projects</div>
            <div className="client-stat-value">{client.projects}</div>
          </div>
          <div className="client-stat">
            <div className="client-stat-label">Billed</div>
            <div className="client-stat-value serif">${client.totalBilled.toLocaleString()}</div>
          </div>
        </div>
        <div className="card-actions">
          <Button variant="ghost" size="sm" onClick={() => onEdit(client)}>
            <Icon name="edit" size={13} />
          </Button>
          <Button variant="ghost" size="sm">
            <Icon name="trash" size={13} />
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default function ClientsPage({ openModal, clearModal }) {
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  // Trigger from topbar "Add client" button
  useState(() => { if (openModal) { setModal('new'); clearModal(); } });

  const filtered = CLIENTS.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search);
    const matchFilter = filter === 'all' || c.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="page-content">
      <div className="page-toolbar">
        <SearchInput value={search} onChange={setSearch} placeholder="Search clients…" />
        <select
          className="field-input field-select toolbar-select"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="client-grid animate-in">
        {filtered.map(client => (
          <ClientCard key={client.id} client={client} onEdit={c => setModal(c)} />
        ))}
      </div>

      {modal && (
        <ClientForm
          client={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
