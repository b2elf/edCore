import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { SECTIONS, can } from '../permissions/roles';
import { logAudit } from '../audit/audit';
import { VIEWS } from './sections';

// One guarded route for every section; the view only renders when the role is allowed.
export default function SectionPage() {
  const { key } = useParams();
  const { user } = useAuth();
  const section = SECTIONS.find(s => s.key === key);
  const allowed = !!user && !!section && can(user.role, section.perm);

  useEffect(() => {
    if (user && section) logAudit({ actor: user.name, role: user.role, action: `Opened ${section.label}`, target: section.key, outcome: allowed ? 'allowed' : 'denied' });
  }, [user, section, allowed]);

  if (!section) return <><h1>Page not found</h1><p className="lede">This page does not exist. <Link to="/app">Back to overview</Link></p></>;
  if (!allowed) return (
    <div className="notice" role="alert">
      <h1>You don&rsquo;t have access to {section.label}</h1>
      <p>Your role can&rsquo;t open this area. The attempt has been recorded in the audit trail. If you need access, ask your school administrator.</p>
      <Link to="/app">Back to overview</Link>
    </div>
  );
  return (
    <>
      <h1>{section.label}</h1>
      <p className="lede">{section.blurb}</p>
      {(() => { const View = VIEWS[section.key]; return <View />; })()}
    </>
  );
}
