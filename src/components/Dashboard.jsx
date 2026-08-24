import { useMemo, useState } from 'react';
import StatCard from './StatCard.jsx';
import InsightPanel from './InsightPanel.jsx';
import { SalesTrendChart, RevenueExpenseChart } from './DashboardCharts.jsx';
import { buildInsightReport } from '../utils/insightEngine.js';
import { SalesIcon, ExpensesIcon, InventoryIcon, CalendarIcon, GripIcon } from './Icons.jsx';

export default function Dashboard({ sales, expenses, inventory, onNavigate }) {
  const [dateRange, setDateRange] = useState('this-month');
  const [compareLastYear, setCompareLastYear] = useState(false);
  const [widgets, setWidgets] = useState(['stats', 'charts', 'tables']);

  const report = useMemo(() => buildInsightReport({ sales, expenses, inventory }), [sales, expenses, inventory]);
  const { salesA, expenseA, invA } = report.stats;

  const money = (n) => `$${Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const moveUp = (idx) => {
    if (idx === 0) return;
    const newWidgets = [...widgets];
    [newWidgets[idx - 1], newWidgets[idx]] = [newWidgets[idx], newWidgets[idx - 1]];
    setWidgets(newWidgets);
  };

  const moveDown = (idx) => {
    if (idx === widgets.length - 1) return;
    const newWidgets = [...widgets];
    [newWidgets[idx + 1], newWidgets[idx]] = [newWidgets[idx], newWidgets[idx + 1]];
    setWidgets(newWidgets);
  };

  const WidgetWrapper = ({ children, index }) => (
    <div style={{ position: 'relative', marginBottom: 28, group: 'widget' }}>
      <div style={{ position: 'absolute', right: -30, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 4, opacity: 0.4 }}>
        <button className="icon-btn" style={{ width: 20, height: 20, padding: 0 }} onClick={() => moveUp(index)} disabled={index === 0}>▲</button>
        <button className="icon-btn" style={{ width: 20, height: 20, padding: 0 }} onClick={() => moveDown(index)} disabled={index === widgets.length - 1}>▼</button>
      </div>
      {children}
    </div>
  );

  const renderWidget = (id, index) => {
    if (id === 'stats') {
      return (
        <WidgetWrapper key={id} index={index}>
          <div className="stat-grid" style={{ marginBottom: 0 }}>
            <svg className="ledger-thread" viewBox="0 0 100 4" preserveAspectRatio="none">
              <line x1="0" y1="2" x2="100" y2="2" stroke="url(#threadGrad)" strokeWidth="1.4" strokeDasharray="0.5 3" strokeLinecap="round" />
              <defs>
                <linearGradient id="threadGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2fd8a9" />
                  <stop offset="55%" stopColor="#8f7ff6" />
                  <stop offset="100%" stopColor="#f0a93e" />
                </linearGradient>
              </defs>
            </svg>
            <StatCard
              label="Units Sold"
              value={salesA ? salesA.totalUnits.toLocaleString() : '—'}
              deltaLabel={salesA ? `${salesA.delta >= 0 ? '+' : ''}${salesA.delta.toFixed(1)}% vs. last ${compareLastYear ? 'year' : 'period'}` : 'No data yet'}
              direction={salesA ? (salesA.delta >= 3 ? 'up' : salesA.delta <= -3 ? 'down' : 'flat') : 'flat'}
              icon={SalesIcon}
            />
            <StatCard
              label="Total Expenses"
              value={expenseA ? money(expenseA.total) : '—'}
              deltaLabel={expenseA ? `${expenseA.delta >= 0 ? '+' : ''}${expenseA.delta.toFixed(1)}% vs. last ${compareLastYear ? 'year' : 'period'}` : 'No data yet'}
              direction={expenseA ? (expenseA.delta >= 3 ? 'up' : expenseA.delta <= -3 ? 'down' : 'flat') : 'flat'}
              icon={ExpensesIcon}
            />
            <StatCard
              label="Low-Stock Items"
              value={invA.lowStockCount}
              deltaLabel={invA.watchCount ? `${invA.watchCount} more on watch` : 'Everything else looks fine'}
              direction={invA.lowStockCount > 0 ? 'down' : 'flat'}
              icon={InventoryIcon}
            />
          </div>
        </WidgetWrapper>
      );
    }
    
    if (id === 'charts') {
      return (
        <WidgetWrapper key={id} index={index}>
          <div className="grid-2">
            <SalesTrendChart sales={sales} />
            <RevenueExpenseChart sales={sales} expenses={expenses} />
          </div>
        </WidgetWrapper>
      );
    }

    if (id === 'tables') {
      return (
        <WidgetWrapper key={id} index={index}>
          <div className="grid-2">
            <div className="stack">
              <div className="neu panel">
                <div className="panel-head">
                  <div>
                    <div className="panel-title">
                      <SalesIcon className="panel-title-icon" />
                      Recent Sales
                    </div>
                  </div>
                  <button className="btn btn-ghost" onClick={() => onNavigate('sales')}>View all</button>
                </div>
                <table className="ledger-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th className="num">Units</th>
                      <th className="num">Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.slice(0, 4).map((s) => (
                      <tr key={s.id}>
                        <td>{s.product}</td>
                        <td className="num">{s.unitsSold}</td>
                        <td className="num">{money(s.revenue)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="neu panel" style={{ marginBottom: 0 }}>
                <div className="panel-head">
                  <div>
                    <div className="panel-title">
                      <InventoryIcon className="panel-title-icon" />
                      Inventory Alerts
                    </div>
                  </div>
                  <button className="btn btn-ghost" onClick={() => onNavigate('inventory')}>View all</button>
                </div>
                <table className="ledger-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th className="num">In Stock</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invA.items.slice(0, 4).map((i) => (
                      <tr key={i.id}>
                        <td>{i.product}</td>
                        <td className="num">{i.currentStock}</td>
                        <td>
                          <span className={`badge ${i.status}`}>
                            <span className="badge-dot" />
                            {i.status === 'low' ? 'Low stock' : i.status === 'watch' ? 'Watch' : 'Healthy'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <InsightPanel report={report} loading={false} />
          </div>
        </WidgetWrapper>
      );
    }
    return null;
  };

  return (
    <div className="page-enter">
      <div className="page-head" style={{ alignItems: 'flex-start' }}>
        <div>
          <div className="page-eyebrow">Overview</div>
          <h1 className="page-title">Good to see you back</h1>
          <p className="page-desc">Here's how the business is trending, at a glance.</p>
        </div>
        
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
            <input type="checkbox" checked={compareLastYear} onChange={e => setCompareLastYear(e.target.checked)} />
            Compare Last Year
          </label>
          <div className="field" style={{ margin: 0 }}>
            <div style={{ position: 'relative' }}>
              <CalendarIcon style={{ position: 'absolute', left: 10, top: 10, width: 14, height: 14, color: 'var(--text-muted)' }} />
              <select value={dateRange} onChange={e => setDateRange(e.target.value)} style={{ paddingLeft: 32, paddingRight: 32, paddingBottom: 8, paddingTop: 8 }}>
                <option value="this-week">This Week</option>
                <option value="this-month">This Month</option>
                <option value="custom">Custom Range...</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div style={{ paddingRight: 30 }}>
        {widgets.map((id, index) => renderWidget(id, index))}
      </div>
    </div>
  );
}
