import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar  from './components/layout/Topbar';
import DashboardPage    from './pages/Dashboard';
import ClientsPage      from './pages/Clients';
import ProjectsPage     from './pages/Projects';
import InvoicesPage     from './pages/Invoices';
import { PaymentsPage } from './pages/Payments';
import TimerPage        from './pages/Timer';
import AnalyticsPage    from './pages/Analytics';
import SettingsPage     from './pages/Settings';
import './styles/globals.css';

const PAGES = {
  dashboard: DashboardPage,
  clients:   ClientsPage,
  projects:  ProjectsPage,
  invoices:  InvoicesPage,
  payments:  PaymentsPage,
  timer:     TimerPage,
  analytics: AnalyticsPage,
  settings:  SettingsPage,
};

export default function App() {
  const [activePage, setActivePage]     = useState('dashboard');
  const [sidebarSlim, setSidebarSlim]   = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [modalTrigger, setModalTrigger] = useState(false);

  const handleNavigate = page => {
    setActivePage(page);
    setModalTrigger(false);
    setMobileOpen(false);
  };

  const ActivePage = PAGES[activePage] || DashboardPage;

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        collapsed={sidebarSlim}
        onToggle={() => setSidebarSlim(s => !s)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className="app-main">
        <Topbar
          activePage={activePage}
          onNew={() => setModalTrigger(true)}
          onMenuToggle={() => setMobileOpen(o => !o)}
        />
        <main className="page-scroll">
          <ActivePage openModal={modalTrigger} clearModal={() => setModalTrigger(false)} />
        </main>
      </div>
    </div>
  );
}
