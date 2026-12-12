import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { BookOpen, CalendarCheck, ClipboardCheck, Eye, EyeOff, FileBarChart, Users, ClipboardList } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_ACCOUNTS, ROLES, ROLE_META, SCHOOL_NAME } from '../../config/demo';
import { fieldId } from '../../hooks/useForm';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Alert, Button, SegmentedControl, TextField } from '../../components/ui';
import { Brand } from '../../components/layout/Brand';

const ROLE_OPTIONS = [
  { value: 'student', label: ROLE_META.student.label, icon: BookOpen },
  { value: 'teacher', label: ROLE_META.teacher.label, icon: ClipboardCheck },
  { value: 'parent', label: ROLE_META.parent.label, icon: Users },
];

const HIGHLIGHTS = [
  { icon: ClipboardList, text: 'Hand in assignments and see grades the moment they are marked.' },
  { icon: CalendarCheck, text: 'Take attendance and review submissions in a few taps.' },
  { icon: FileBarChart, text: 'Follow each child’s progress, attendance and school notices.' },
];

export default function SignInPage() {
  useDocumentTitle('Sign in');
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  if (user) return <Navigate to={`/${user.role}`} replace />;

  const changeRole = (next) => {
    // If the form still holds the previous role's demo login, swap it for the new role's.
    const prev = DEMO_ACCOUNTS[role];
    if (email === prev.email && password === prev.password) {
      setEmail(DEMO_ACCOUNTS[next].email);
      setPassword(DEMO_ACCOUNTS[next].password);
    }
    setRole(next);
    setErrors({});
  };

  const useDemo = () => {
    setEmail(DEMO_ACCOUNTS[role].email);
    setPassword(DEMO_ACCOUNTS[role].password);
    setErrors({});
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const result = signIn({ role, email, password });
    if (result.ok) {
      navigate(`/${role}`, { replace: true });
      return;
    }
    setErrors(result.errors);
    const first = result.errors.email ? 'email' : result.errors.password ? 'password' : null;
    if (first) requestAnimationFrame(() => document.getElementById(fieldId(first))?.focus());
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel (desktop) */}
      <aside className="hidden flex-col justify-between bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 p-12 text-white lg:flex">
        <Brand inverted />
        <div className="max-w-md">
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white">Everything school, in one calm place.</h2>
          <ul className="mt-8 space-y-5">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-brand-50">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-base leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-brand-200">{SCHOOL_NAME} · Prototype with sample data only</p>
      </aside>

      <main id="main" className="flex min-h-screen flex-col justify-center px-4 py-10 sm:px-8">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Brand />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back</h1>
          <p className="mt-1 text-base text-slate-600">Choose your role and sign in to continue.</p>

          <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
            <SegmentedControl legend="I am a" name="role" options={ROLE_OPTIONS} value={role} onChange={changeRole} />
            <p className="-mt-2 text-sm text-slate-600">{ROLE_META[role].description}</p>

            {errors.form && <Alert tone="danger">{errors.form}</Alert>}

            <TextField
              name="email"
              label="Email"
              type="email"
              required
              autoComplete="username"
              inputMode="email"
              value={email}
              error={errors.email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@school.org"
            />
            <div>
              <TextField
                name="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                error={errors.password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-pressed={showPassword}
                className="-mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-semibold text-brand-800 hover:underline"
              >
                {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                {showPassword ? 'Hide password' : 'Show password'}
              </button>
            </div>

            <div className="space-y-3 pt-1">
              <Button type="submit" size="lg" fullWidth>
                Sign In
              </Button>
              <Button variant="secondary" size="lg" fullWidth onClick={useDemo}>
                Use demo credentials
              </Button>
            </div>
          </form>

          <p className="mt-6 rounded-lg bg-slate-100 p-3 text-sm text-slate-700">
            <span className="font-semibold">Demo mode:</span> “Use demo credentials” fills in the {ROLE_META[role].label.toLowerCase()} login. You can switch roles at any time from the account menu once signed in.
          </p>
          <p className="mt-4 text-center text-xs text-slate-600">Roles: {ROLES.map((r) => ROLE_META[r].label).join(' · ')}</p>
        </div>
      </main>
    </div>
  );
}
