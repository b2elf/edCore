import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { ROLE_LABEL, SECTIONS, can } from '../permissions/roles';

export default function Overview() {
  const { user } = useAuth();
  if (!user) return null;
  const allowed = SECTIONS.filter(s => can(user.role, s.perm));
  const blocked = SECTIONS.filter(s => !can(user.role, s.perm));
  return (
    <>
      <h1>Welcome, {user.name}</h1>
      <p className="lede">You are signed in as {ROLE_LABEL[user.role].toLowerCase()}. This is what your role can open.</p>
      <div className="grid">
        {allowed.map(s => (
          <Link key={s.key} to={`/app/s/${s.key}`} className="tile"><strong>{s.label}</strong><span>{s.blurb}</span></Link>
        ))}
      </div>
      <h2>Not available to your role</h2>
      <p className="lede">Try opening one to see how access is refused and recorded.</p>
      <ul className="denied">
        {blocked.map(s => <li key={s.key}><Link to={`/app/s/${s.key}`}>{s.label}</Link></li>)}
      </ul>
    </>
  );
}
