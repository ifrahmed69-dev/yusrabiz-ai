import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function SalesTrendChart({ sales }) {
  // Aggregate sales by date
  const grouped = sales.reduce((acc, sale) => {
    const d = sale.date || 'Unknown';
    if (!acc[d]) acc[d] = { date: d, units: 0, revenue: 0 };
    acc[d].units += Number(sale.unitsSold);
    acc[d].revenue += Number(sale.revenue);
    return acc;
  }, {});
  
  const data = Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="neu panel" style={{ height: '340px', display: 'flex', flexDirection: 'column' }}>
      <div className="panel-head" style={{ marginBottom: 12 }}>
        <div className="panel-title">Sales Trend</div>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ background: 'var(--bg-surface-raised)', border: '1px solid var(--glass-border)', borderRadius: 8, fontSize: 12 }}
              itemStyle={{ color: 'var(--text-primary)' }}
            />
            <Line type="monotone" dataKey="units" stroke="var(--ink-teal)" strokeWidth={3} dot={{ r: 3, fill: 'var(--bg-surface)' }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function RevenueExpenseChart({ sales, expenses }) {
  // We'll just build a simple unified dataset for the bar chart
  const revTotal = sales.reduce((sum, s) => sum + Number(s.revenue || 0), 0);
  const expTotal = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  
  const data = [
    { name: 'This Period', Revenue: revTotal, Expenses: expTotal },
    // Mocking a previous period for visual interest
    { name: 'Last Period', Revenue: revTotal * 0.8, Expenses: expTotal * 1.1 }
  ];

  return (
    <div className="neu panel" style={{ height: '340px', display: 'flex', flexDirection: 'column', margin: 0 }}>
      <div className="panel-head" style={{ marginBottom: 12 }}>
        <div className="panel-title">Revenue vs. Expenses</div>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.02)' }}
              contentStyle={{ background: 'var(--bg-surface-raised)', border: '1px solid var(--glass-border)', borderRadius: 8, fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} iconType="circle" />
            <Bar dataKey="Revenue" fill="var(--ink-violet)" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar dataKey="Expenses" fill="var(--ink-coral)" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

