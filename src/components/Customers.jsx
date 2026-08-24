import { UsersIcon, PlusIcon } from './Icons.jsx';

export default function Customers() {
  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">CRM</div>
          <h1 className="page-title">Customers</h1>
          <p className="page-desc">Track your most valuable clients and their recent activity.</p>
        </div>
        <button className="btn btn-primary">
          <PlusIcon style={{ width: 15, height: 15 }} />
          Add Customer
        </button>
      </div>

      <div className="neu panel">
        <div className="panel-head">
          <div className="panel-title">
            <UsersIcon className="panel-title-icon" />
            Top Clients
          </div>
        </div>
        
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th className="num">Lifetime Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Acme Corp</td>
              <td>billing@acmecorp.com</td>
              <td><span className="badge healthy"><span className="badge-dot" />Active</span></td>
              <td className="num">$4,250.00</td>
            </tr>
            <tr>
              <td>Stark Industries</td>
              <td>tony@stark.com</td>
              <td><span className="badge healthy"><span className="badge-dot" />Active</span></td>
              <td className="num">$2,100.50</td>
            </tr>
            <tr>
              <td>Wayne Enterprises</td>
              <td>bruce@wayne.com</td>
              <td><span className="badge watch"><span className="badge-dot" />Inactive</span></td>
              <td className="num">$850.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

