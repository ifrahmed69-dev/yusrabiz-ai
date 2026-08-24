import { useState, useMemo } from 'react';
import { InventoryIcon, TrashIcon, InboxIcon, PlusIcon } from './Icons.jsx';
import { makeId } from '../utils/storage.js';
import { analyzeInventory } from '../utils/insightEngine.js';

const empty = { product: '', currentStock: '', reorderLevel: '', avgWeeklyDemand: '' };

export default function Inventory({ inventory, setInventory }) {
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('product');
  const [sortAsc, setSortAsc] = useState(true);

  const analyzed = analyzeInventory(inventory);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = () => {
    if (!form.product || form.currentStock === '') return;
    if (editingId) {
      setInventory(inventory.map(i => i.id === editingId ? {
        ...i,
        product: form.product.trim(),
        currentStock: Number(form.currentStock) || 0,
        reorderLevel: Number(form.reorderLevel) || 0,
        avgWeeklyDemand: Number(form.avgWeeklyDemand) || 0
      } : i));
      setEditingId(null);
    } else {
      const entry = {
        id: makeId('i'),
        product: form.product.trim(),
        currentStock: Number(form.currentStock) || 0,
        reorderLevel: Number(form.reorderLevel) || 0,
        avgWeeklyDemand: Number(form.avgWeeklyDemand) || 0
      };
      setInventory([entry, ...inventory]);
    }
    setForm(empty);
  };

  const handleEdit = (i) => {
    setEditingId(i.id);
    setForm({
      product: i.product,
      currentStock: i.currentStock,
      reorderLevel: i.reorderLevel,
      avgWeeklyDemand: i.avgWeeklyDemand
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(empty);
  };

  const removeItem = (id) => {
    setInventory(inventory.filter((i) => i.id !== id));
    if (editingId === id) cancelEdit();
  };

  const exportCSV = () => {
    const headers = 'ID,Product,CurrentStock,ReorderLevel,AvgWeeklyDemand,Status\n';
    const rows = analyzed.items.map(i => `"${i.id}","${i.product}",${i.currentStock},${i.reorderLevel},${i.avgWeeklyDemand},"${i.status}"`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventory_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  const handleSort = (field) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(true); }
  };

  const filteredItems = useMemo(() => {
    return analyzed.items
      .filter(i => i.product.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        let vA = a[sortField];
        let vB = b[sortField];
        if (typeof vA === 'string') return sortAsc ? vA.localeCompare(vB) : vB.localeCompare(vA);
        return sortAsc ? (vA - vB) : (vB - vA);
      });
  }, [analyzed.items, search, sortField, sortAsc]);

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Inventory</div>
          <h1 className="page-title">Inventory Alerts</h1>
          <p className="page-desc">Compare stock on hand against demand so restocking decisions happen before shelves run empty.</p>
        </div>
        <button className="btn btn-ghost" onClick={exportCSV}>
          📥 Export CSV
        </button>
      </div>

      <div className="grid-2">
        <div className="neu panel" style={{ order: 2 }}>
          <div className="panel-head" style={{ marginBottom: 12 }}>
            <div className="panel-title">
              <InventoryIcon className="panel-title-icon" />
              Stock Ledger ({filteredItems.length})
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input 
                type="text" 
                placeholder="Search inventory..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ padding: '6px 10px', fontSize: 12, background: 'var(--bg-well)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-sm)', color: '#fff' }} 
              />
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="empty-state">
              <InboxIcon />
              <h4>{search ? 'No matching items found' : 'No inventory tracked yet'}</h4>
              <p>{search ? 'Try adjusting your search query.' : 'Add a product to start monitoring reorder risk.'}</p>
            </div>
          ) : (
            <table className="ledger-table">
              <thead>
                <tr>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('product')}>
                    Product {sortField === 'product' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num" style={{ cursor: 'pointer' }} onClick={() => handleSort('currentStock')}>
                    In Stock {sortField === 'currentStock' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num" style={{ cursor: 'pointer' }} onClick={() => handleSort('reorderLevel')}>
                    Reorder At {sortField === 'reorderLevel' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num">Weeks Cover</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((i) => (
                  <tr key={i.id} style={{ background: editingId === i.id ? 'rgba(143,127,246,0.1)' : undefined }}>
                    <td>{i.product}</td>
                    <td className="num">{i.currentStock}</td>
                    <td className="num">{i.reorderLevel}</td>
                    <td className="num">{i.weeksOfCover === Infinity ? '—' : i.weeksOfCover.toFixed(1)}</td>
                    <td>
                      <span className={`badge ${i.status}`}>
                        <span className="badge-dot" />
                        {i.status === 'low' ? 'Low stock' : i.status === 'watch' ? 'Watch' : 'Healthy'}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-btn" onClick={() => handleEdit(i)} aria-label={`Edit ${i.product}`}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
                            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                          </svg>
                        </button>
                        <button className="icon-btn" onClick={() => removeItem(i.id)} aria-label={`Remove ${i.product}`}>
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
              {editingId ? 'Edit Product' : 'Track a Product'}
            </div>
            {editingId && (
              <button className="btn btn-ghost" style={{ padding: '4px 8px', fontSize: 11 }} onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
          <div className="field">
            <label>Product</label>
            <input placeholder="e.g. Rice (5kg)" value={form.product} onChange={update('product')} />
          </div>
          <div className="field-row">
            <div className="field">
              <label>Current Stock</label>
              <input type="number" placeholder="18" value={form.currentStock} onChange={update('currentStock')} />
            </div>
            <div className="field">
              <label>Reorder Level</label>
              <input type="number" placeholder="50" value={form.reorderLevel} onChange={update('reorderLevel')} />
            </div>
          </div>
          <div className="field">
            <label>Average Weekly Demand</label>
            <input type="number" placeholder="190" value={form.avgWeeklyDemand} onChange={update('avgWeeklyDemand')} />
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleSave}>
            {editingId ? 'Update Product' : 'Add Product'}
          </button>
        </div>
      </div>
    </div>
  );
}
