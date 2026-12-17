import { useState } from 'react';
// Tab-only persistence for demo state. The MVP stores this in Supabase.
export function useStore<T>(key: string, init: T): [T, (v: T) => void] {
  const [v, set] = useState<T>(() => { try { const r = sessionStorage.getItem('edcore.' + key); return r ? JSON.parse(r) : init; } catch { return init; } });
  return [v, (n: T) => { set(n); try { sessionStorage.setItem('edcore.' + key, JSON.stringify(n)); } catch { /* unavailable */ } }];
}
