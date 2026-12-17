import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { ROLE_LABEL, SECTIONS, can } from '../permissions/roles';

export default function Shell() {
  const { user, signOut } = useAuth();
  const nav = useNavigate();
  if (!user) return <Navigate to="/login" replace />;
  const items = SECTIONS.filter(s => can(user.role, s.perm));
  return (
    <div className="shell">
      <div className="demo-banner" role="note">Demo mode: all people and data are fictional, and sign-in is simulated. Do not enter real information.</div>
      <aside className="side" aria-label="Main navigation">
        <div className="brand">edCore</div>
        <nav>
          <NavLink to="/app" end>Overview</NavLink>
          {items.map(s => <NavLink key={s.key} to={`/app/s/${s.key}`}>{s.label}</NavLink>)}
          {can(user.role, 'audit.view') && <NavLink to="/app/audit">Audit trail</NavLink>}
        </nav>
        <div className="who">
          <strong>{user.name}</strong>
          <span>{ROLE_LABEL[user.role]}</span>
          <button className="ghost" onClick={() => { signOut(); nav('/login'); }}>Sign out</button>
        </div>
      </aside>
      <main className="main"><Outlet /></main>
    </div>
  );
}
