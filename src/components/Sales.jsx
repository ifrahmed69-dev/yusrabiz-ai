import { useState, useMemo } from 'react';
import { SalesIcon, TrashIcon, InboxIcon, PlusIcon } from './Icons.jsx';
import { makeId } from '../utils/storage.js';

const empty = { product: '', unitsSold: '', prevUnitsSold: '', revenue: '' };

export default function Sales({ sales, setSales }) {
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('product');
  const [sortAsc, setSortAsc] = useState(true);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = () => {
    if (!form.product || !form.unitsSold) return;
    if (editingId) {
      setSales(sales.map(s => s.id === editingId ? {
        ...s,
        product: form.product.trim(),
        unitsSold: Number(form.unitsSold) || 0,
        prevUnitsSold: Number(form.prevUnitsSold) || 0,
        revenue: Number(form.revenue) || 0,
      } : s));
      setEditingId(null);
    } else {
      const entry = {
        id: makeId('s'),
        product: form.product.trim(),
        unitsSold: Number(form.unitsSold) || 0,
        prevUnitsSold: Number(form.prevUnitsSold) || 0,
        revenue: Number(form.revenue) || 0,
        date: new Date().toISOString().slice(0, 10)
      };
      setSales([entry, ...sales]);
    }
    setForm(empty);
  };

  const handleEdit = (s) => {
    setEditingId(s.id);
    setForm({
      product: s.product,
      unitsSold: s.unitsSold,
      prevUnitsSold: s.prevUnitsSold,
      revenue: s.revenue
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(empty);
  };

  const removeSale = (id) => {
    setSales(sales.filter((s) => s.id !== id));
    if (editingId === id) cancelEdit();
  };

  const exportCSV = () => {
    const headers = 'ID,Product,UnitsSold,PrevUnitsSold,Revenue,Date\n';
    const rows = sales.map(s => `"${s.id}","${s.product}",${s.unitsSold},${s.prevUnitsSold},${s.revenue},"${s.date || ''}"`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  const handleSort = (field) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(true); }
  };

  const filteredSales = useMemo(() => {
    return sales
      .filter(s => s.product.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        let vA = a[sortField];
        let vB = b[sortField];
        if (typeof vA === 'string') return sortAsc ? vA.localeCompare(vB) : vB.localeCompare(vA);
        return sortAsc ? (vA - vB) : (vB - vA);
      });
  }, [sales, search, sortField, sortAsc]);

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Sales</div>
          <h1 className="page-title">Sales Summary</h1>
          <p className="page-desc">Log units sold per product so the assistant can spot what's moving and what's slowing down.</p>
        </div>
        <button className="btn btn-ghost" onClick={exportCSV}>
          📥 Export CSV
        </button>
      </div>

      <div className="grid-2">
        <div className="neu panel" style={{ order: 2 }}>
          <div className="panel-head" style={{ marginBottom: 12 }}>
            <div className="panel-title">
              <SalesIcon className="panel-title-icon" />
              Sales Ledger ({filteredSales.length})
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input 
                type="text" 
                placeholder="Search sales..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ padding: '6px 10px', fontSize: 12, background: 'var(--bg-well)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-sm)', color: '#fff' }} 
              />
            </div>
          </div>

          {filteredSales.length === 0 ? (
            <div className="empty-state">
              <InboxIcon />
              <h4>{search ? 'No matching sales found' : 'No sales recorded yet'}</h4>
              <p>{search ? 'Try adjusting your search query.' : 'Add your first sale using the form to start building insight.'}</p>
            </div>
          ) : (
            <table className="ledger-table">
              <thead>
                <tr>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('product')}>
                    Product {sortField === 'product' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num" style={{ cursor: 'pointer' }} onClick={() => handleSort('unitsSold')}>
                    This Period {sortField === 'unitsSold' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num" style={{ cursor: 'pointer' }} onClick={() => handleSort('prevUnitsSold')}>
                    Previous {sortField === 'prevUnitsSold' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num" style={{ cursor: 'pointer' }} onClick={() => handleSort('revenue')}>
                    Revenue {sortField === 'revenue' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredSales.map((s) => (
                  <tr key={s.id} style={{ background: editingId === s.id ? 'rgba(143,127,246,0.1)' : undefined }}>
                    <td>{s.product}</td>
                    <td className="num">{s.unitsSold}</td>
                    <td className="num">{s.prevUnitsSold}</td>
                    <td className="num">${Number(s.revenue).toFixed(2)}</td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-btn" onClick={() => handleEdit(s)} aria-label={`Edit ${s.product}`}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
                            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                          </svg>
                        </button>
                        <button className="icon-btn" onClick={() => removeSale(s.id)} aria-label={`Remove ${s.product}`}>
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="neu panel" style={{ order: 1 }}>
          <div className="panel-head">
            <div className="panel-title">
              <PlusIcon className="panel-title-icon" />
              {editingId ? 'Edit Sale' : 'Log a Sale'}
            </div>
            {editingId && (
              <button className="btn btn-ghost" style={{ padding: '4px 8px', fontSize: 11 }} onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
          <div className="field">
            <label>Product</label>
            <input placeholder="e.g. Sugar (1kg)" value={form.product} onChange={update('product')} />
          </div>
          <div className="field-row">
            <div className="field">
              <label>Units Sold (this period)</label>
              <input type="number" placeholder="125" value={form.unitsSold} onChange={update('unitsSold')} />
            </div>
            <div className="field">
              <label>Units Sold (previous period)</label>
              <input type="number" placeholder="90" value={form.prevUnitsSold} onChange={update('prevUnitsSold')} />
            </div>
          </div>
          <div className="field">
            <label>Revenue ($)</label>
            <input type="number" placeholder="312.50" value={form.revenue} onChange={update('revenue')} />
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleSave}>
            {editingId ? 'Update Sale' : 'Add Sale'}
          </button>
        </div>
      </div>
    </div>
  );
}
