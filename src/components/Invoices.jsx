import { InvoiceIcon, PlusIcon } from './Icons.jsx';

export default function Invoices() {
  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Billing</div>
          <h1 className="page-title">Invoices</h1>
          <p className="page-desc">Manage accounts receivable and outstanding payments.</p>
        </div>
        <button className="btn btn-primary">
          <PlusIcon style={{ width: 15, height: 15 }} />
          Create Invoice
        </button>
      </div>

      <div className="neu panel">
        <div className="panel-head">
          <div className="panel-title">
            <InvoiceIcon className="panel-title-icon" />
            Recent Invoices
          </div>
        </div>
        
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Client</th>
              <th>Date</th>
              <th>Status</th>
              <th className="num">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>INV-2026-001</td>
              <td>Acme Corp</td>
              <td>Aug 14, 2026</td>
              <td><span className="badge healthy"><span className="badge-dot" />Paid</span></td>
              <td className="num">$1,200.00</td>
            </tr>
            <tr>
              <td>INV-2026-002</td>
              <td>Stark Industries</td>
              <td>Aug 18, 2026</td>
              <td><span className="badge watch"><span className="badge-dot" />Pending</span></td>
              <td className="num">$450.00</td>
            </tr>
            <tr>
              <td>INV-2026-003</td>
              <td>Wayne Enterprises</td>
              <td>Jul 01, 2026</td>
              <td><span className="badge low"><span className="badge-dot" />Overdue</span></td>
              <td className="num">$850.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

