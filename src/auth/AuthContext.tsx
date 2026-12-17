import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { DEMO_USERS, type DemoUser } from '../data/sample';
import { logAudit } from '../audit/audit';

// Demo-only auth. Anyone can open dev tools and change this, so it protects nothing.
// The MVP replaces this file with Supabase Auth; screens keep using useAuth().
interface Auth { user: DemoUser | null; signIn: (id: string) => void; signOut: () => void }
const Ctx = createContext<Auth | null>(null);
const KEY = 'edcore.user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => {
    const id = sessionStorage.getItem(KEY);
    return DEMO_USERS.find(u => u.id === id) ?? null;
  });
  const value = useMemo<Auth>(() => ({
    user,
    signIn: id => {
      const u = DEMO_USERS.find(x => x.id === id);
      if (!u) return;
      sessionStorage.setItem(KEY, id); setUser(u);
      logAudit({ actor: u.name, role: u.role, action: 'Signed in', target: 'edCore demo', outcome: 'allowed' });
    },
    signOut: () => {
      if (user) logAudit({ actor: user.name, role: user.role, action: 'Signed out', target: 'edCore demo', outcome: 'allowed' });
      sessionStorage.removeItem(KEY); setUser(null);
    },
  }), [user]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth must be used inside AuthProvider');
  return c;
}
