import { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate a brief network request for a professional feel
    setTimeout(() => {
      onLogin();
    }, 800);
  };

  return (
    <div className="login-wrapper">
      <div className="neu login-card page-enter">
        <div className="login-header">
          <div className="brand-mark" style={{ margin: '0 auto 16px', width: 48, height: 48 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
              <path d="M4 17l5-5 3 3 8-9" />
              <path d="M14 6h6v6" />
            </svg>
          </div>
          <h1 className="page-title" style={{ fontSize: 22, textAlign: 'center' }}>Welcome Back</h1>
          <p className="page-desc" style={{ textAlign: 'center', margin: '6px auto 0' }}>Sign in to YusraBiz AI to access your dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="field">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="you@company.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 12 }} disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="login-footer">
          <span className="pulse-dot" style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--ink-violet)', marginRight: 6 }}></span>
          Demo mode: Any credentials will work
        </div>
      </div>
    </div>
  );
}

