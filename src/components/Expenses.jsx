import { useState, useMemo } from 'react';
import { ExpensesIcon, TrashIcon, InboxIcon, PlusIcon } from './Icons.jsx';
import { makeId } from '../utils/storage.js';

const empty = { category: '', amount: '', prevAmount: '' };

export default function Expenses({ expenses, setExpenses }) {
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('category');
  const [sortAsc, setSortAsc] = useState(true);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = () => {
    if (!form.category || !form.amount) return;
    if (editingId) {
      setExpenses(expenses.map(e => e.id === editingId ? {
        ...e,
        category: form.category.trim(),
        amount: Number(form.amount) || 0,
        prevAmount: Number(form.prevAmount) || 0,
      } : e));
      setEditingId(null);
    } else {
      const entry = {
        id: makeId('e'),
        category: form.category.trim(),
        amount: Number(form.amount) || 0,
        prevAmount: Number(form.prevAmount) || 0,
        date: new Date().toISOString().slice(0, 10)
      };
      setExpenses([entry, ...expenses]);
    }
    setForm(empty);
  };

  const handleEdit = (e) => {
    setEditingId(e.id);
    setForm({
      category: e.category,
      amount: e.amount,
      prevAmount: e.prevAmount
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(empty);
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    if (editingId === id) cancelEdit();
  };

  const exportCSV = () => {
    const headers = 'ID,Category,Amount,PrevAmount,Date\n';
    const rows = expenses.map(e => `"${e.id}","${e.category}",${e.amount},${e.prevAmount},"${e.date || ''}"`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  const handleSort = (field) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(true); }
  };

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter(e => e.category.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        let vA = a[sortField];
        let vB = b[sortField];
        if (typeof vA === 'string') return sortAsc ? vA.localeCompare(vB) : vB.localeCompare(vA);
        return sortAsc ? (vA - vB) : (vB - vA);
      });
  }, [expenses, search, sortField, sortAsc]);

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Expenses</div>
          <h1 className="page-title">Expense Summary</h1>
          <p className="page-desc">Track where money is going, by category, so rising costs surface before they become a problem.</p>
        </div>
        <button className="btn btn-ghost" onClick={exportCSV}>
          📥 Export CSV
        </button>
      </div>

      <div className="grid-2">
        <div className="neu panel" style={{ order: 2 }}>
          <div className="panel-head" style={{ marginBottom: 12 }}>
            <div className="panel-title">
              <ExpensesIcon className="panel-title-icon" />
              Expense Ledger ({filteredExpenses.length})
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input 
                type="text" 
                placeholder="Search expenses..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ padding: '6px 10px', fontSize: 12, background: 'var(--bg-well)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-sm)', color: '#fff' }} 
              />
            </div>
          </div>

          {filteredExpenses.length === 0 ? (
            <div className="empty-state">
              <InboxIcon />
              <h4>{search ? 'No matching expenses found' : 'No expenses recorded yet'}</h4>
              <p>{search ? 'Try adjusting your search query.' : 'Add your first expense using the form to start tracking costs.'}</p>
            </div>
          ) : (
            <table className="ledger-table">
              <thead>
                <tr>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('category')}>
                    Category {sortField === 'category' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num" style={{ cursor: 'pointer' }} onClick={() => handleSort('amount')}>
                    This Period {sortField === 'amount' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th className="num" style={{ cursor: 'pointer' }} onClick={() => handleSort('prevAmount')}>
                    Previous {sortField === 'prevAmount' ? (sortAsc ? '▲' : '▼') : ''}
                  </th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map((e) => (
                  <tr key={e.id} style={{ background: editingId === e.id ? 'rgba(143,127,246,0.1)' : undefined }}>
                    <td>{e.category}</td>
                    <td className="num">${Number(e.amount).toFixed(2)}</td>
                    <td className="num">${Number(e.prevAmount).toFixed(2)}</td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-btn" onClick={() => handleEdit(e)} aria-label={`Edit ${e.category}`}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
                            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                          </svg>
                        </button>
                        <button className="icon-btn" onClick={() => removeExpense(e.id)} aria-label={`Remove ${e.category}`}>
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
              {editingId ? 'Edit Expense' : 'Log an Expense'}
            </div>
            {editingId && (
              <button className="btn btn-ghost" style={{ padding: '4px 8px', fontSize: 11 }} onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
          <div className="field">
            <label>Category</label>
            <input placeholder="e.g. Inventory Restock" value={form.category} onChange={update('category')} />
          </div>
          <div className="field-row">
            <div className="field">
              <label>Amount ($, this period)</label>
              <input type="number" placeholder="620.00" value={form.amount} onChange={update('amount')} />
            </div>
            <div className="field">
              <label>Amount ($, previous period)</label>
              <input type="number" placeholder="540.00" value={form.prevAmount} onChange={update('prevAmount')} />
            </div>
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleSave}>
            {editingId ? 'Update Expense' : 'Add Expense'}
          </button>
        </div>
      </div>
    </div>
  );
}
