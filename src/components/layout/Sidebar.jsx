import Icon from '../ui/Icon';
import './layout.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview',     icon: 'grid'   },
  { id: 'clients',   label: 'Clients',      icon: 'users'  },
  { id: 'projects',  label: 'Projects',     icon: 'folder' },
  { id: 'invoices',  label: 'Invoices',     icon: 'file'   },
  { id: 'payments',  label: 'Payments',     icon: 'card'   },
];

const TOOL_ITEMS = [
  { id: 'timer',     label: 'Time Tracker', icon: 'clock'  },
  { id: 'analytics', label: 'Analytics',    icon: 'chart'  },
  { id: 'settings',  label: 'Settings',     icon: 'cog'    },
];

function NavItem({ item, active, collapsed, onClick }) {
  return (
    <div
      className={`nav-item ${active ? 'nav-item-active' : ''}`}
      style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
      onClick={() => onClick(item.id)}
      title={collapsed ? item.label : ''}
    >
      <Icon name={item.icon} size={15} color={active ? 'var(--ink)' : 'var(--ink3)'} />
      {!collapsed && <span>{item.label}</span>}
    </div>
  );
}

export default function Sidebar({ activePage, onNavigate, collapsed, onToggle, mobileOpen, onMobileClose }) {
  const handleNavClick = (id) => {
    onNavigate(id);
    if (onMobileClose) onMobileClose(); // close drawer on mobile after nav
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {mobileOpen && <div className="sidebar-backdrop" onClick={onMobileClose} />}

      <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        {/* Logo / toggle */}
        <div className="sidebar-logo" onClick={onToggle}>
          <div className="logo-mark">
            <Icon name="zap" size={13} color="#fff" />
          </div>
          {!collapsed && (
            <span className="logo-text">Freelance<em>OS</em></span>
          )}
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {!collapsed && <div className="nav-section-label">Workspace</div>}
          {NAV_ITEMS.map(item => (
            <NavItem key={item.id} item={item} active={activePage === item.id} collapsed={collapsed} onClick={handleNavClick} />
          ))}

          {!collapsed && <div className="nav-section-label" style={{ marginTop: 8 }}>Tools</div>}
          {collapsed && <div style={{ height: 8 }} />}
          {TOOL_ITEMS.map(item => (
            <NavItem key={item.id} item={item} active={activePage === item.id} collapsed={collapsed} onClick={handleNavClick} />
          ))}
        </nav>

        {/* User */}
        <div className="sidebar-user">
          <div className="user-avatar">AJ</div>
          {!collapsed && (
            <div className="user-info">
              <div className="user-name">Alex Johnson</div>
              <div className="user-plan">Pro plan</div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
