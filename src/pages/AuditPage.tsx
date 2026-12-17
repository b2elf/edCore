import { useAuth } from '../auth/AuthContext';
import { can } from '../permissions/roles';
import { readAudit } from '../audit/audit';

export default function AuditPage() {
  const { user } = useAuth();
  if (!can(user?.role, 'audit.view')) return <div className="notice" role="alert"><h1>You don&rsquo;t have access to the audit trail</h1><p>Only school administrators can review sensitive activity.</p></div>;
  const rows = readAudit();
  return (
    <>
      <h1>Audit trail</h1>
      <p className="lede">Sign-ins and area access during this demo session. Sign in as another role and try a restricted area to see denied attempts here.</p>
      {rows.length === 0 ? <div className="placeholder">Nothing recorded yet. Open a few areas, then come back.</div> : (
        <div className="table-wrap"><table>
          <thead><tr><th>Time</th><th>Person</th><th>Action</th><th>Result</th></tr></thead>
          <tbody>{rows.map((r, i) => (
            <tr key={i}><td>{new Date(r.at).toLocaleTimeString()}</td><td>{r.actor} ({r.role})</td><td>{r.action}</td>
              <td><span className={`chip ${r.outcome}`}>{r.outcome === 'allowed' ? 'Allowed' : 'Denied'}</span></td></tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
