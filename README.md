# Brightwood Academy Portal — clickable prototype

React + Tailwind, frontend only (mock data, no backend).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/ (relative paths, HashRouter)
```

**Demo logins** (password `demo1234`): `maya.patel@brightwood.demo` (student), `d.okafor@brightwood.demo` (teacher), `priya.patel@brightwood.demo` (parent). Or use "Use demo credentials"; switch role any time from the account menu.

**Demo flows**
1. Student → Assignments → Submit "Quadratic Equations Problem Set".
2. Teacher (account menu → Teacher view) → Submissions → Grade Maya's work (try a score over 20).
3. Parent → select Leo Patel → View full report; switch back to Maya.

See `PROJECT_MAP.md` for the code layout.
