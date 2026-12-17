// Demo audit trail, kept in this browser tab only. In the MVP this is a
// server-side, append-only table that users cannot edit.
export interface AuditEntry { at: string; actor: string; role: string; action: string; target: string; outcome: 'allowed' | 'denied' }
const KEY = 'edcore.audit';

export const readAudit = (): AuditEntry[] => {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? '[]'); } catch { return []; }
};

export const logAudit = (e: Omit<AuditEntry, 'at'>) => {
  try { sessionStorage.setItem(KEY, JSON.stringify([{ at: new Date().toISOString(), ...e }, ...readAudit()].slice(0, 200))); } catch { /* storage unavailable */ }
};
