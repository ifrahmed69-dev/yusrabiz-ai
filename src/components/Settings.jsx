import { useState } from 'react';
import { SettingsIcon } from './Icons.jsx';

export default function Settings({ onLogout }) {
  const [saved, setSaved] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [stripeConnected, setStripeConnected] = useState(false);
  const [qbConnected, setQbConnected] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Preferences</div>
          <h1 className="page-title">Settings</h1>
          <p className="page-desc">Configure your profile, currency, notification alerts, and active integrations.</p>
        </div>
      </div>

      <div className="grid-2">
        <form className="neu panel" onSubmit={handleSave}>
          <div className="panel-head">
            <div className="panel-title">
              <SettingsIcon className="panel-title-icon" />
              Profile &amp; Preferences
            </div>
          </div>
          
          <div className="field">
            <label>Full Name</label>
            <input type="text" defaultValue="Yusra" required />
          </div>
          <div className="field">
            <label>Email Address</label>
            <input type="email" defaultValue="admin@yusrabiz.ai" required />
          </div>
          <div className="field">
            <label>Business Name</label>
            <input type="text" defaultValue="YusraBiz LLC" required />
          </div>
          <div className="field-row">
            <div className="field">
              <label>Currency</label>
              <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="KES">KES (KSh)</option>
              </select>
            </div>
            <div className="field">
              <label>Stock Email Alerts</label>
              <select value={emailAlerts ? 'yes' : 'no'} onChange={(e) => setEmailAlerts(e.target.value === 'yes')}>
                <option value="yes">Enabled (Instant)</option>
                <option value="no">Disabled</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary mt-8">
            {saved ? '✓ Changes Saved!' : 'Save Changes'}
          </button>
        </form>

        <div className="stack">
          <div className="glass panel">
            <div className="panel-head">
              <div className="panel-title">Integrations</div>
            </div>
            <p className="text-muted" style={{ fontSize: 13, marginBottom: 16 }}>Connect external services to sync your data automatically.</p>
            <div className="flex-between mt-8" style={{ padding: '12px 0', borderTop: '1px solid var(--glass-border)' }}>
              <div>
                <span style={{ fontSize: 14, fontWeight: 600, display: 'block' }}>Stripe Payments</span>
                <span style={{ fontSize: 11.5, color: stripeConnected ? 'var(--ink-teal)' : 'var(--text-muted)' }}>
                  {stripeConnected ? '● Connected &amp; Syncing' : 'Offline'}
                </span>
              </div>
              <button 
                className={`btn ${stripeConnected ? 'btn-ghost' : 'btn-primary'}`} 
                style={{ padding: '6px 12px', fontSize: 12 }}
                onClick={() => setStripeConnected(!stripeConnected)}
              >
                {stripeConnected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
            <div className="flex-between" style={{ padding: '12px 0', borderTop: '1px solid var(--glass-border)' }}>
              <div>
                <span style={{ fontSize: 14, fontWeight: 600, display: 'block' }}>QuickBooks Online</span>
                <span style={{ fontSize: 11.5, color: qbConnected ? 'var(--ink-teal)' : 'var(--text-muted)' }}>
                  {qbConnected ? '● Connected &amp; Syncing' : 'Offline'}
                </span>
              </div>
              <button 
                className={`btn ${qbConnected ? 'btn-ghost' : 'btn-primary'}`} 
                style={{ padding: '6px 12px', fontSize: 12 }}
                onClick={() => setQbConnected(!qbConnected)}
              >
                {qbConnected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </div>

          <div className="neu panel" style={{ borderColor: 'rgba(242,104,92,0.2)' }}>
            <div className="panel-head">
              <div className="panel-title" style={{ color: 'var(--ink-coral)' }}>Danger Zone</div>
            </div>
            <p className="text-muted" style={{ fontSize: 13, marginBottom: 16 }}>Sign out of your current session or delete your account data.</p>
            <button className="btn btn-danger-ghost" onClick={onLogout}>Sign Out of YusraBiz AI</button>
          </div>
        </div>
      </div>
    </div>
  );
}

