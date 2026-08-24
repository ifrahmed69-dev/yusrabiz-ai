import { useEffect, useState } from 'react';
import Login from './components/Login.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import Sales from './components/Sales.jsx';
import Expenses from './components/Expenses.jsx';
import Inventory from './components/Inventory.jsx';
import AIInsights from './components/AIInsights.jsx';
import Customers from './components/Customers.jsx';
import Invoices from './components/Invoices.jsx';
import Reports from './components/Reports.jsx';
import Team from './components/Team.jsx';
import Settings from './components/Settings.jsx';
import { loadCollection, saveCollection } from './utils/storage.js';
import { sampleSales, sampleExpenses, sampleInventory } from './utils/sampleData.js';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return window.localStorage.getItem('yusrabiz:auth') === 'true';
  });
  const [page, setPage] = useState('dashboard');

  const [sales, setSales] = useState(() => loadCollection('sales', sampleSales));
  const [expenses, setExpenses] = useState(() => loadCollection('expenses', sampleExpenses));
  const [inventory, setInventory] = useState(() => loadCollection('inventory', sampleInventory));

  useEffect(() => { saveCollection('sales', sales); }, [sales]);
  useEffect(() => { saveCollection('expenses', expenses); }, [expenses]);
  useEffect(() => { saveCollection('inventory', inventory); }, [inventory]);

  const handleLogin = () => {
    window.localStorage.setItem('yusrabiz:auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    window.localStorage.removeItem('yusrabiz:auth');
    setIsAuthenticated(false);
    setPage('dashboard');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Sidebar active={page} onNavigate={setPage} />
      <main className="main-area">
        {page === 'dashboard' && (
          <Dashboard sales={sales} expenses={expenses} inventory={inventory} onNavigate={setPage} />
        )}
        {page === 'sales' && <Sales sales={sales} setSales={setSales} />}
        {page === 'expenses' && <Expenses expenses={expenses} setExpenses={setExpenses} />}
        {page === 'inventory' && <Inventory inventory={inventory} setInventory={setInventory} />}
        {page === 'insights' && <AIInsights sales={sales} expenses={expenses} inventory={inventory} />}
        {page === 'customers' && <Customers />}
        {page === 'invoices' && <Invoices />}
        {page === 'reports' && <Reports />}
        {page === 'team' && <Team />}
        {page === 'settings' && <Settings onLogout={handleLogout} />}
      </main>
    </div>
  );
}
