import { useState, type ReactNode } from 'react';
import { useAuth } from '../auth/AuthContext';
import { logAudit } from '../audit/audit';
import { useStore } from '../data/store';
import { CASES, CLASSES, DEMO_USERS, EVIDENCE, HISTORY, INITIAL_MARKS, PROGRAMMES, STUDENTS } from '../data/sample';

function useMe() {
  const { user } = useAuth();
  const u = user!;
  const log = (action: string, target: string) => logAudit({ actor: u.name, role: u.role, action, target, outcome: 'allowed' });
  const ownId = u.studentId ?? u.childIds?.[0];
  const myClasses = u.classes ?? CLASSES.map(c => c.id);
  return { u, log, ownId, myClasses };
}
const Table = ({ head, children }: { head: string[]; children: ReactNode }) => (
  <div className="table-wrap"><table><thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div>
);
const Saved = ({ on }: { on: boolean }) => <span className="saved" role="status">{on ? 'Saved and recorded in the audit trail.' : ''}</span>;

function School() {
  return <Table head={['Class', 'Class teacher', 'Students']}>{CLASSES.map(c => (
    <tr key={c.id}><td>Grade {c.id}</td><td>{c.teacher}</td><td>{STUDENTS.filter(s => s.cls === c.id).length}</td></tr>))}</Table>;
}

function People() {
  const { log } = useMe();
  const [sent, setSent] = useState(false);
  return <>
    <Table head={['Name', 'Role / class']}>
      {DEMO_USERS.map(p => <tr key={p.id}><td>{p.name}</td><td>{p.role}</td></tr>)}
      {STUDENTS.map(s => <tr key={s.id}><td>{s.name}</td><td>student, Grade {s.cls}</td></tr>)}
    </Table>
    <p><button className="btn" onClick={() => { log('Invited a new user', 'people'); setSent(true); }}>Invite a user</button> <Saved on={sent} /></p>
  </>;
}

function Attendance() {
  const { log, myClasses } = useMe();
  const [cls, setCls] = useState(myClasses[0]);
  const kids = STUDENTS.filter(s => s.cls === cls);
  const [reg, setReg] = useStore<Record<string, string>>('att-' + cls, {});
  const [saved, setSaved] = useState(false);
  return <>
    <label>Class <select value={cls} onChange={e => { setCls(e.target.value); setSaved(false); }}>{myClasses.map(c => <option key={c} value={c}>Grade {c}</option>)}</select></label>
    <Table head={['Student', 'Today']}>{kids.map(s => (
      <tr key={s.id}><td>{s.name}</td><td><div className="seg" role="group" aria-label={`Attendance for ${s.name}`}>
        {[['P', 'Present'], ['L', 'Late'], ['A', 'Absent']].map(([k, label]) => (
          <button key={k} aria-pressed={(reg[s.id] ?? 'P') === k} onClick={() => { setReg({ ...reg, [s.id]: k }); setSaved(false); }}>{label}</button>))}
      </div></td></tr>))}</Table>
    <p><button className="btn" onClick={() => { log('Saved attendance register', 'Grade ' + cls); setSaved(true); }}>Save register</button> <Saved on={saved} /></p>
  </>;
}

function MyAttendance() {
  const { ownId } = useMe();
  const kid = STUDENTS.find(s => s.id === ownId)!;
  const [reg] = useStore<Record<string, string>>('att-' + kid.cls, {});
  const word: Record<string, string> = { P: 'Present', L: 'Late', A: 'Absent' };
  return <>
    <p className="lede">Showing {kid.name}, Grade {kid.cls}. Records for other students are not available to you.</p>
    <Table head={['Day', 'Status']}>
      <tr><td>Today</td><td>{word[reg[kid.id] ?? 'P']}</td></tr>
      {HISTORY.map(h => <tr key={h.day}><td>{h.day}</td><td>{word[h.s]}</td></tr>)}
    </Table>
  </>;
}

function Grades() {
  const { log, myClasses } = useMe();
  const kids = STUDENTS.filter(s => myClasses.includes(s.cls));
  const [marks, setMarks] = useStore<Record<string, number>>('marks', INITIAL_MARKS);
  const [saved, setSaved] = useState(false);
  return <>
    <p className="lede">Mathematics, Term 1, out of 100. You see only your assigned classes.</p>
    <Table head={['Student', 'Class', 'Mark']}>{kids.map(s => (
      <tr key={s.id}><td>{s.name}</td><td>{s.cls}</td><td><input type="number" min={0} max={100} aria-label={`Mark for ${s.name}`} value={marks[s.id] ?? ''}
        onChange={e => { setMarks({ ...marks, [s.id]: Math.min(100, Math.max(0, Number(e.target.value))) }); setSaved(false); }} /></td></tr>))}</Table>
    <p><button className="btn" onClick={() => { log('Saved marks', 'Mathematics Term 1'); setSaved(true); }}>Save marks</button> <Saved on={saved} /></p>
  </>;
}

function MyProgress() {
  const { ownId } = useMe();
  const kid = STUDENTS.find(s => s.id === ownId)!;
  const [marks] = useStore<Record<string, number>>('marks', INITIAL_MARKS);
  const [c] = useStore<Record<string, boolean>>('consent-' + kid.id, {});
  return <>
    <p className="lede">Showing {kid.name}. A mark is one piece of evidence, so the work below sits beside it.</p>
    <div className="tile"><strong>Mathematics, Term 1</strong><span>{marks[kid.id]} out of 100</span></div>
    <h2>Evidence of learning</h2>
    <div className="grid">{EVIDENCE.filter(e => c.edriot !== false || e.source !== 'EdRiot Labs').map(e => (
      <div className="tile" key={e.title}><strong>{e.title}</strong><span>{e.note}</span><span className="src">{e.source}</span></div>))}</div>
  </>;
}

function Wellbeing() {
  const { log } = useMe();
  const [open, setOpen] = useState<string[]>([]);
  return <>
    <p className="lede">Details stay hidden until you open a case. Each opening is recorded with your name.</p>
    <Table head={['Case', 'Type', 'Details']}>{CASES.map(c => (
      <tr key={c.id}><td>{c.id}: {c.student}</td><td>{c.type}</td><td>{open.includes(c.id) ? c.note
        : <button className="btn small" onClick={() => { log('Opened confidential case', c.id); setOpen([...open, c.id]); }}>Open case</button>}</td></tr>))}</Table>
  </>;
}

const Switch = ({ label, hint, on, set }: { label: string; hint: string; on: boolean; set: (v: boolean) => void }) => (
  <label className="switch"><input type="checkbox" checked={on} onChange={e => set(e.target.checked)} /><span><strong>{label}</strong><small>{hint}</small></span></label>
);

function Consent() {
  const { u, log, ownId } = useMe();
  const [school, setSchool] = useStore<Record<string, boolean>>('school-consent', {});
  const [kid, setKid] = useStore<Record<string, boolean>>('consent-' + ownId, {});
  if (u.role === 'admin') return <>
    <p className="lede">The school owns its records. Nothing leaves without your approval here and each family&rsquo;s own consent.</p>
    <Switch label="Allow Alliance participation" hint="Lets the school join Alliance programmes. The school works fully without it." on={!!school.alliance} set={v => { setSchool({ ...school, alliance: v }); log(v ? 'Enabled Alliance participation' : 'Disabled Alliance participation', 'school consent'); }} />
    <Switch label="Allow ARIA research studies" hint="Lets ARIA invite the school to studies. Each study needs separate approval." on={!!school.aria} set={v => { setSchool({ ...school, aria: v }); log(v ? 'Enabled ARIA research' : 'Disabled ARIA research', 'school consent'); }} />
  </>;
  const set = (k: string, v: boolean, label: string) => { setKid({ ...kid, [k]: v }); log(`${v ? 'Allowed' : 'Withdrew'}: ${label}`, 'student ' + ownId); };
  return <>
    <p className="lede">Choose what is shared about your child. You can change this at any time.</p>
    <Switch label="Share achievements with Alliance" hint="Certificates and participation records for Alliance programmes." on={!!kid.alliance} set={v => set('alliance', v, 'Alliance sharing')} />
    <Switch label="Include EdRiot Labs practice in the learning profile" hint="On by default. Turn off to keep tool practice separate." on={kid.edriot !== false} set={v => set('edriot', v, 'EdRiot Labs in profile')} />
    <Switch label="Take part in ARIA research (anonymised)" hint="Only applies if the school has also allowed ARIA studies." on={!!kid.aria} set={v => set('aria', v, 'ARIA research')} />
  </>;
}

function Alliance() {
  const { log } = useMe();
  const [school] = useStore<Record<string, boolean>>('school-consent', {});
  const [joined, setJoined] = useStore<string[]>('programmes', []);
  return <>
    {!school.alliance && <div className="notice soft">Alliance participation is off. Turn it on in Consent &amp; sharing to join programmes.</div>}
    <Table head={['Programme', 'Status', '']}>{PROGRAMMES.map(p => { const on = joined.includes(p); return (
      <tr key={p}><td>{p}</td><td>{on ? 'Joined' : 'Not joined'}</td><td><button className="btn small" disabled={!school.alliance}
        onClick={() => { setJoined(on ? joined.filter(x => x !== p) : [...joined, p]); log(on ? 'Left programme' : 'Joined programme', p); }}>{on ? 'Leave' : 'Join'}</button></td></tr>); })}</Table>
  </>;
}

export const VIEWS: Record<string, () => ReactNode> = {
  school: School, people: People, attendance: Attendance, 'my-attendance': MyAttendance, grades: Grades,
  'my-progress': MyProgress, wellbeing: Wellbeing, consent: Consent, alliance: Alliance,
};
