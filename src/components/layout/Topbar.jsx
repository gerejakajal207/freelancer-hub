import Icon from '../ui/Icon';
import { Button } from '../ui';

const PAGE_TITLES = {
  dashboard: 'Good morning, Alex.',
  clients:   'Clients',
  projects:  'Projects',
  invoices:  'Invoices',
  payments:  'Payments',
  timer:     'Time Tracker',
  analytics: 'Analytics',
  settings:  'Settings',
};

const NEW_BUTTON_LABELS = {
  clients:  'Add client',
  projects: 'New project',
  invoices: 'New invoice',
};

export default function Topbar({ activePage, onNew, onMenuToggle }) {
  const newLabel = NEW_BUTTON_LABELS[activePage];

  return (
    <header className="topbar">
      {/* Hamburger — mobile only */}
      <button className="topbar-menu-btn" onClick={onMenuToggle} aria-label="Open menu">
        <Icon name="menu" size={20} color="var(--ink2)" />
      </button>

      <span className="topbar-title serif">{PAGE_TITLES[activePage]}</span>

      <div className="topbar-actions">
        <div className="notif-wrap">
          <Icon name="bell" size={17} color="var(--ink3)" />
          <span className="notif-dot" />
        </div>
        {newLabel && (
          <Button variant="dark" onClick={onNew}>
            <Icon name="plus" size={13} color="#fff" />
            <span className="btn-label">{newLabel}</span>
          </Button>
        )}
      </div>
    </header>
  );
}
