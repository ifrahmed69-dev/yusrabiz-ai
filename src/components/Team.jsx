import { ShieldIcon, PlusIcon } from './Icons.jsx';

export default function Team() {
  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Organization</div>
          <h1 className="page-title">Team Management</h1>
          <p className="page-desc">Manage staff roles, access permissions, and active sessions.</p>
        </div>
        <button className="btn btn-primary">
          <PlusIcon style={{ width: 15, height: 15 }} />
          Invite Member
        </button>
      </div>

      <div className="neu panel">
        <div className="panel-head">
          <div className="panel-title">
            <ShieldIcon className="panel-title-icon" />
            Active Staff
          </div>
        </div>
        
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Last Active</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Yusra A.</td>
              <td>Owner / Admin</td>
              <td>Just now</td>
              <td><span className="badge healthy"><span className="badge-dot" />Online</span></td>
            </tr>
            <tr>
              <td>Dania Y.</td>
              <td>Manager</td>
              <td>2 hours ago</td>
              <td><span className="badge watch"><span className="badge-dot" />Away</span></td>
            </tr>
            <tr>
              <td>John Doe</td>
              <td>Cashier</td>
              <td>2 days ago</td>
              <td><span className="badge low"><span className="badge-dot" />Offline</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

