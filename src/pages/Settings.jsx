import { useState } from 'react';
import { Card, Button, Input, Textarea, Select, Toggle } from '../components/ui';
import Icon from '../components/ui/Icon';
import './pages.css';

const SETTING_TABS = [
  ['profile',       'Profile'],
  ['invoice',       'Invoice'],
  ['billing',       'Billing'],
  ['notifications', 'Notifications'],
  ['account',       'Account'],
];

const NOTIFICATION_PREFS = [
  { label: 'Invoice paid',    desc: 'Get notified when a client pays'      },
  { label: 'Invoice overdue', desc: 'Alert when payment is past due date'  },
  { label: 'Deadline alert',  desc: 'Reminder 3 days before project due'   },
  { label: 'New message',     desc: 'When a client sends a message'        },
  { label: 'Weekly digest',   desc: 'Email summary every Monday'           },
];

function ProfileTab() {
  return (
    <div className="settings-section">
      <h3 className="settings-title serif">Profile</h3>
      <div className="avatar-row">
        <div className="settings-avatar">AJ</div>
        <div>
          <Button variant="outline" size="sm">Change photo</Button>
          <div className="avatar-hint">JPG or PNG, max 2 MB</div>
        </div>
      </div>
      <hr className="divider" />
      <div className="form-stack">
        <div className="form-grid-2">
          <Input label="First name" defaultValue="Alex"    />
          <Input label="Last name"  defaultValue="Johnson" />
        </div>
        <Input label="Email" type="email" defaultValue="alex@freelanceos.io" />
        <div className="form-grid-2">
          <Input label="Phone"   defaultValue="+1 555 0100" />
          <Select label="Country">
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Canada</option>
            <option>India</option>
          </Select>
        </div>
        <Textarea label="Bio" defaultValue="Independent designer & developer, 8+ years." />
        <div style={{ maxWidth: 180 }}>
          <Input label="Hourly rate ($)" type="number" defaultValue="150" />
        </div>
        <div><Button variant="dark">Save changes</Button></div>
      </div>
    </div>
  );
}

function InvoiceTab() {
  return (
    <div className="settings-section">
      <h3 className="settings-title serif">Invoice Defaults</h3>
      <div className="form-stack">
        <Input label="Business name" defaultValue="Alex Johnson Design" />
        <div style={{ maxWidth: 180 }}>
          <Input label="Invoice prefix" defaultValue="INV-" />
        </div>
        <div className="form-grid-2">
          <Select label="Payment terms">
            <option>Net 14</option>
            <option>Net 30</option>
            <option>Due on receipt</option>
          </Select>
          <Input label="Default tax (%)" type="number" defaultValue="0" />
        </div>
        <Textarea label="Footer note" defaultValue="Thank you for your business. Payment via bank transfer or PayPal." />
        <div style={{ maxWidth: 200 }}>
          <Select label="Currency">
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
            <option>INR (₹)</option>
          </Select>
        </div>
        <div><Button variant="dark">Save</Button></div>
      </div>
    </div>
  );
}

function BillingTab() {
  const methods = [
    { name: 'Bank transfer', detail: 'Chase ••••4892',        icon: 'dollar' },
    { name: 'PayPal',        detail: 'alex@freelanceos.io',   icon: 'globe'  },
  ];
  return (
    <div className="settings-section">
      <h3 className="settings-title serif">Payment Methods</h3>
      <div className="form-stack">
        {methods.map(m => (
          <div key={m.name} className="payment-method-row">
            <div className="payment-method-info">
              <Icon name={m.icon} size={15} color="var(--ink3)" />
              <div>
                <div className="payment-method-name">{m.name}</div>
                <div className="payment-method-detail">{m.detail}</div>
              </div>
            </div>
            <Button variant="ghost" size="sm">Edit</Button>
          </div>
        ))}
        <div>
          <Button variant="outline" size="sm">
            <Icon name="plus" size={12} /> Add method
          </Button>
        </div>
      </div>
    </div>
  );
}

function NotificationsTab() {
  const [prefs, setPrefs] = useState([true, true, true, false, true]);
  const toggle = i => setPrefs(prev => { const n = [...prev]; n[i] = !n[i]; return n; });

  return (
    <div className="settings-section">
      <h3 className="settings-title serif">Notifications</h3>
      <div className="notif-list">
        {NOTIFICATION_PREFS.map((pref, i) => (
          <div key={i} className="notif-row">
            <div>
              <div className="notif-label">{pref.label}</div>
              <div className="notif-desc">{pref.desc}</div>
            </div>
            <Toggle checked={prefs[i]} onChange={() => toggle(i)} />
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountTab() {
  return (
    <div className="settings-section">
      <h3 className="settings-title serif">Account</h3>
      <div className="form-stack">
        <div style={{ maxWidth: 300 }}>
          <Input label="Current password" type="password" placeholder="••••••••" />
        </div>
        <div className="form-grid-2" style={{ maxWidth: 440 }}>
          <Input label="New password"     type="password" placeholder="••••••••" />
          <Input label="Confirm password" type="password" placeholder="••••••••" />
        </div>
        <div><Button variant="dark">Update password</Button></div>
        <hr className="divider" />
        <div className="danger-zone">
          <div className="danger-title">Danger zone</div>
          <div className="danger-desc">Permanently delete your account. This cannot be undone.</div>
          <Button variant="danger">Delete account</Button>
        </div>
      </div>
    </div>
  );
}

const TAB_COMPONENTS = {
  profile:       <ProfileTab />,
  invoice:       <InvoiceTab />,
  billing:       <BillingTab />,
  notifications: <NotificationsTab />,
  account:       <AccountTab />,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="settings-layout animate-in">
      {/* Sidebar nav */}
      <Card className="settings-nav-card">
        {SETTING_TABS.map(([key, label]) => (
          <div
            key={key}
            className={`settings-nav-item ${activeTab === key ? 'settings-nav-active' : ''}`}
            onClick={() => setActiveTab(key)}
          >
            {label}
          </div>
        ))}
      </Card>

      {/* Content */}
      <Card className="settings-content-card">
        {TAB_COMPONENTS[activeTab]}
      </Card>
    </div>
  );
}
