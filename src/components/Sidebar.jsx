import { useState } from 'react';
import { DashboardIcon, SalesIcon, ExpensesIcon, InventoryIcon, InsightIcon, UsersIcon, InvoiceIcon, SettingsIcon, ChartIcon, ShieldIcon } from './Icons.jsx';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
  { id: 'sales', label: 'Sales', icon: SalesIcon },
  { id: 'expenses', label: 'Expenses', icon: ExpensesIcon },
  { id: 'inventory', label: 'Inventory', icon: InventoryIcon },
  { id: 'insights', label: 'AI Insights', icon: InsightIcon },
  { id: 'customers', label: 'Customers', icon: UsersIcon },
  { id: 'invoices', label: 'Invoices', icon: InvoiceIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon },
  { id: 'team', label: 'Team', icon: ShieldIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon }
];

export default function Sidebar({ active, onNavigate }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  const filteredNav = NAV.filter(item => item.label.toLowerCase().includes(navSearch.toLowerCase()));

  return (
    <aside className="sidebar">
      <div className="brand-block" style={{ position: 'relative' }}>
        <div className="brand-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 17l5-5 3 3 8-9" />
            <path d="M14 6h6v6" />
          </svg>
        </div>
        <div>
          <div className="brand-name">YusraBiz AI</div>
          <div className="brand-sub">SaaS Edition</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
          <div 
            style={{ position: 'relative', cursor: 'pointer', padding: 4 }}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 18, height: 18, color: showNotifications ? 'var(--ink-violet)' : 'var(--text-muted)' }}>
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            <span style={{ position: 'absolute', top: 2, right: 2, width: 8, height: 8, background: 'var(--ink-coral)', borderRadius: '50%' }}></span>
          </div>
        </div>

        {showNotifications && (
          <div 
            className="neu" 
            style={{ 
              position: 'absolute', 
              top: 50, 
              right: 0, 
              width: 250, 
              zIndex: 100, 
              padding: 12, 
              background: 'var(--bg-surface-raised)',
              border: '1px solid var(--glass-border)',
              borderRadius: 12,
              boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8, borderBottom: '1px solid var(--glass-border)', paddingBottom: 6 }}>
              Notifications (3)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 11.5 }}>
              <div style={{ color: 'var(--ink-coral)' }}>⚠️ Sugar (1kg) stock critical (20 units left)</div>
              <div style={{ color: 'var(--ink-teal)' }}>📈 Rice (5kg) revenue crossed $1,000</div>
              <div style={{ color: 'var(--text-secondary)' }}>💡 New AI weekly insight generated</div>
            </div>
          </div>
        )}
      </div>
      
      <div className="field" style={{ margin: '0 14px 4px' }}>
        <input 
          type="text" 
          placeholder="Quick jump / search..." 
          value={navSearch}
          onChange={(e) => setNavSearch(e.target.value)}
          style={{ fontSize: 12, padding: '8px 12px', background: 'rgba(255,255,255,0.03)' }} 
        />
      </div>

      <ul className="nav-list" style={{ overflowY: 'auto' }}>
        {filteredNav.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <div
                className={`nav-item${isActive ? ' active' : ''}`}
                role="button"
                tabIndex={0}
                onClick={() => onNavigate(item.id)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onNavigate(item.id)}
              >
                <Icon />
                <span>{item.label}</span>
                <span className="nav-dot" style={{ marginLeft: 'auto' }} />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="sidebar-footer">
        <strong>Local &amp; private</strong>
        Your data stays in this browser's storage — no account, no server required.
      </div>
    </aside>
  );
}
