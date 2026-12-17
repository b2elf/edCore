import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { DEMO_USERS } from '../data/sample';
import { ROLE_LABEL } from '../permissions/roles';

export default function Login() {
  const { user, signIn } = useAuth();
  const nav = useNavigate();
  if (user) return <Navigate to="/app" replace />;
  return (
    <div className="login">
      <header>
        <h1>edCore</h1>
        <p>One platform for running a school, teaching, and following each student&rsquo;s growth.</p>
      </header>
      <div className="demo-banner" role="note">Demo mode: all people and data are fictional, and sign-in is simulated.</div>
      <h2>Choose who you want to sign in as</h2>
      <ul className="roles">
        {DEMO_USERS.map(u => (
          <li key={u.id}>
            <button className="role-card" onClick={() => { signIn(u.id); nav('/app'); }}>
              <span className="role-tag">{ROLE_LABEL[u.role]}</span>
              <strong>{u.name}</strong>
              <span>{u.summary}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
