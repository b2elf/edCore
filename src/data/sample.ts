// Fictional demo data. Never put real student data in this demo.
import type { Role } from '../permissions/roles';

export interface DemoUser { id: string; name: string; role: Role; summary: string; childIds?: string[]; studentId?: string; classes?: string[] }
export const DEMO_USERS: DemoUser[] = [
  { id: 'u-admin', name: 'Ms. Zainab Abbas', role: 'admin', summary: 'Runs the school. Sees administration, people, wellbeing records and the audit trail.' },
  { id: 'u-teacher', name: 'Mr. Imran Haider', role: 'teacher', summary: 'Teaches Grades 4 and 5. Sees only assigned classes. No access to wellbeing records.', classes: ['4A', '5A'] },
  { id: 'u-parent', name: 'Mrs. Fatima Ali', role: 'parent', summary: 'Guardian of one student. Sees only her own child and decides what is shared.', childIds: ['s-1'] },
  { id: 'u-student', name: 'Ayesha Ali', role: 'student', summary: 'Grade 4 student. Sees her own attendance and learning progress.', studentId: 's-1' },
];
export interface Student { id: string; name: string; cls: string }
export const STUDENTS: Student[] = [
  { id: 's-1', name: 'Ayesha Ali', cls: '4A' }, { id: 's-2', name: 'Bilal Khan', cls: '4A' }, { id: 's-3', name: 'Sana Raza', cls: '4A' },
  { id: 's-4', name: 'Hamza Baig', cls: '5A' }, { id: 's-5', name: 'Maryam Shah', cls: '5A' }, { id: 's-6', name: 'Yasir Iqbal', cls: '6A' },
];
export const CLASSES = [
  { id: '4A', teacher: 'Mr. Imran Haider' }, { id: '5A', teacher: 'Mr. Imran Haider' }, { id: '6A', teacher: 'Ms. Nargis Bano' },
];
export const INITIAL_MARKS: Record<string, number> = { 's-1': 82, 's-2': 67, 's-3': 74, 's-4': 58, 's-5': 91, 's-6': 70 };
export const HISTORY = [
  { day: 'Mon', s: 'P' }, { day: 'Tue', s: 'P' }, { day: 'Wed', s: 'L' }, { day: 'Thu', s: 'P' }, { day: 'Fri', s: 'A' },
];
export const EVIDENCE = [
  { title: 'Apricot drying experiment', note: 'Compared sun and shade drying; recorded weights daily.', source: 'Seed & Spark' },
  { title: 'Urdu writing practice', note: 'Completed 12 word-building exercises, improving week on week.', source: 'EdRiot Labs' },
  { title: 'Class bridge-building challenge', note: 'Led her group and explained why the arch held.', source: 'Teacher observation' },
];
export const CASES = [
  { id: 'c-101', student: 'Student in 5A', type: 'Attendance concern', note: 'Missed three days; family contacted, follow-up planned.' },
  { id: 'c-102', student: 'Student in 6A', type: 'Counselling referral', note: 'Referred to school counsellor with guardian agreement.' },
];
export const PROGRAMMES = ['Seed & Spark', 'Core & Catalyst', 'Friction & Forge', 'Riot & Rigor', 'EdRiot Labs tools', 'ARIA research studies'];
