// Single source of truth for who can do what. In the MVP the same table is
// enforced server-side with Supabase row-level security; the UI only mirrors it.
export type Role = 'admin' | 'teacher' | 'parent' | 'student';

export type Permission =
  | 'school.manage' | 'people.manage' | 'attendance.mark' | 'attendance.viewOwn'
  | 'grades.enter' | 'grades.viewOwn' | 'wellbeing.view' | 'consent.manage'
  | 'alliance.share' | 'audit.view';

export const ROLE_LABEL: Record<Role, string> = {
  admin: 'Principal / admin', teacher: 'Teacher', parent: 'Parent', student: 'Student',
};

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: ['school.manage', 'people.manage', 'attendance.mark', 'grades.enter', 'wellbeing.view', 'consent.manage', 'alliance.share', 'audit.view'],
  teacher: ['attendance.mark', 'grades.enter'],
  parent: ['attendance.viewOwn', 'grades.viewOwn', 'consent.manage'],
  student: ['attendance.viewOwn', 'grades.viewOwn'],
};

export const can = (role: Role | undefined, perm: Permission) =>
  !!role && ROLE_PERMISSIONS[role].includes(perm);

export interface Section { key: string; label: string; perm: Permission; blurb: string }

// Each entry becomes a nav item (if allowed) and a guarded route.
export const SECTIONS: Section[] = [
  { key: 'school', label: 'School setup', perm: 'school.manage', blurb: 'Campuses, academic years, classes and sections.' },
  { key: 'people', label: 'People & access', perm: 'people.manage', blurb: 'Students, guardians, staff, invitations and role assignments.' },
  { key: 'attendance', label: 'Attendance', perm: 'attendance.mark', blurb: 'Daily registers for your assigned classes.' },
  { key: 'my-attendance', label: 'Attendance record', perm: 'attendance.viewOwn', blurb: 'Attendance for the child or student linked to your account.' },
  { key: 'grades', label: 'Assessment', perm: 'grades.enter', blurb: 'Enter marks and feedback for your assigned subjects.' },
  { key: 'my-progress', label: 'Learning progress', perm: 'grades.viewOwn', blurb: 'Results and development evidence you are allowed to see.' },
  { key: 'wellbeing', label: 'Wellbeing & safeguarding', perm: 'wellbeing.view', blurb: 'Confidential case records with strict, audited access.' },
  { key: 'consent', label: 'Consent & sharing', perm: 'consent.manage', blurb: 'Approve or withdraw what is shared beyond the school.' },
  { key: 'alliance', label: 'Alliance programmes', perm: 'alliance.share', blurb: 'Optional participation in Alliance, EVOLVE, EdRiot Labs and ARIA.' },
];
