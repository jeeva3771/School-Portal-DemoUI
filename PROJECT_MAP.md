# PROJECT_MAP — Brightwood Academy Portal (prototype)

Frontend-only React 18 + Vite + Tailwind 3 prototype. Mock data, in-memory state, HashRouter.

## Structure
| Area | Files | Purpose |
|---|---|---|
| Entry | `src/main.jsx`, `App.jsx`, `routes/AppRoutes.jsx`, `routes/RequireRole.jsx` | Providers, route map, role guards |
| Design system | `components/ui/*` (barrel `index.js`) | Button, Badge, Alert, Card, fields, SegmentedControl, FileField, DataTable (table ≥md / cards <md), EmptyState, ProgressBar, FormParts |
| Domain widgets | `components/domain/*` | StatusBadges, AttendanceStrip, TimetableList, ChildSelector, Instructions, NotFoundState |
| Layout | `components/layout/*` | AppShell, Sidebar (lg full / md rail), MobileDrawer (<md), TopBar, UserMenu (switch role), PageHeader (breadcrumbs + back) |
| Config | `config/demo.js`, `config/navigation.js` | Demo date/accounts, per-role nav |
| Data | `data/*` | Static seed: people, timetable, assignments, submissions, attendance (generated), grades, announcements, enquiries |
| Store | `store/schoolReducer.js`, `store/selectors.js`, `context/*` | Mutable state (submissions, assignments, attendance overrides, enquiries) + derived selectors |
| Hooks/utils | `hooks/useForm.js`, `utils/*`, `services/authService.js` | Form + validation, dates, formatting, mock auth |

## Features (src/features)
- **auth/SignInPage** — role picker, validation, demo credentials.
- **student/** — Dashboard, AssignmentsPage (search+filters), AssignmentDetailPage, SubmitAssignmentPage (file, note, confirm, receipt).
- **teacher/** — Dashboard, StudentsPage, AttendancePage, CreateAssignmentPage, SubmissionsPage, ReviewSubmissionPage (score validation).
- **parent/** — ParentDashboard, ReportPage (both driven by `ParentContext` selected child), EnquiryPage (edit → preview → sent).

## Key flows
1. Student: Assignments → Submit (as-101) → receipt → appears in teacher Submissions.
2. Teacher: Submissions → Grade → score appears in student Recent grades + parent views.
3. Parent: Dashboard → pick Leo → View full report.

## Gotchas
- "Today" is fixed: `DEMO_TODAY=2026-12-14`, `DEMO_NOW=09:40` (config/demo.js). Statuses/due text derive from it.
- State is in-memory; reload or "Reset demo data" restores seed.
- Form field ids are `field-<name>` (useForm focuses the first invalid one).
- Assignment status is derived (`getAssignmentStatus`), never stored.
- Keep new tables on `DataTable` so phone cards keep title + actions.
