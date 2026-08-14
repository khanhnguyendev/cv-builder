# CV Builder

A web app for building professional, ATS-compliant CVs. Live preview that matches
the exported PDF pixel-for-pixel; export to PDF, JSON, and CSV; data persisted
per account.

Built end-to-end from `SPEC.md`. Zero paid resources.

## Run locally

```bash
pnpm install
pnpm dev           # http://localhost:3000
pnpm test          # unit tests (vitest)
pnpm typecheck     # tsc --noEmit
pnpm build         # production build
```

**Demo mode.** With no `.env.local`, the app runs in *demo mode*: no auth, CVs
saved to `localStorage`. All features work — sign in / multi-device sync
require Supabase (below).

## End-to-end acceptance checks

```bash
pnpm dev &                            # in one shell
node scripts/e2e-smoke.mjs            # 17 checks — quick loop
node scripts/e2e-comprehensive.mjs    # 12 checks — every SPEC criterion
node scripts/print-screenshot.mjs     # writes artifacts/{preview-*.png,demo-cv.pdf}
```

Both scripts drive the actual running app with headless Chromium and verify
autosave, offline queue, validation, template switching, exports, refresh
persistence, multi-CV mgmt, all 9 section types, and Vietnamese diacritics.

## Deploying to production (free tier)

Two external accounts are needed — I could not create them for you:

### 1. Supabase (free tier)

1. Create a project at <https://supabase.com>.
2. In the SQL editor, run `supabase/schema.sql` (creates the `cvs` table with
   Row Level Security).
3. In **Authentication → Providers**, enable **Email** and enable magic-link
   sign-in.
4. In **Authentication → URL Configuration**, set:
   - Site URL: `https://<your-vercel-domain>` (or `http://localhost:3000` for dev)
   - Additional redirect URLs: add `https://<your-vercel-domain>/auth/callback`
5. Copy from **Project Settings → API**:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (not required at MVP, kept
     for future admin ops)

### 2. Vercel (Hobby / free)

1. Import this repo at <https://vercel.com/new>.
2. Framework preset auto-detects Next.js.
3. Add the three env vars above.
4. Add `NEXT_PUBLIC_SITE_URL=https://<your-vercel-domain>`.
5. Deploy.

That's it — no other services. Everything else (PDF, JSON, CSV, ATS checker,
autosave, offline queue, templates, drag-drop, validation) runs client-side.

## Stack, decisions, and free-tier limits

See `DECISIONS.md`. Short version:

| Layer | Choice | Free-tier headroom |
|---|---|---|
| Framework | Next.js 14 (App Router) | Vercel Hobby: 100 GB/mo bandwidth |
| DB + Auth | Supabase | 500 MB DB, 50k MAU, 3 magic-link emails/hour |
| PDF export | Browser `window.print()` from a dedicated `/print` route | zero server cost, guaranteed preview↔PDF fidelity |
| Fonts | Inter + Source Serif 4 via `next/font` (Vietnamese subset) | bundled at build, no external font CDN |

At MVP-scale traffic, every service listed sits well inside its free tier. No
usage-based overages will be enabled without asking.

## Project structure

```
src/
├── app/                     # Next.js App Router routes
│   ├── page.tsx             # landing
│   ├── sign-in/             # magic-link sign-in
│   ├── auth/                # /auth/callback, /auth/sign-out
│   ├── dashboard/           # multi-CV list, import JSON
│   └── cv/[id]/             # editor + /cv/[id]/print
├── components/
│   ├── editor/              # editor UI, save indicator, preview panel
│   └── templates/           # ClassicATS, ModernATS, CreativeTwoCol
├── lib/
│   ├── cv-types.ts          # data model
│   ├── cv-schema.ts         # zod schemas + validation
│   ├── cv-defaults.ts       # factory functions
│   ├── cv-repo.ts           # Supabase | localStorage repository
│   ├── editor-store.ts      # Zustand editor state
│   ├── use-autosave.ts      # debounced save + offline queue
│   ├── ats-checker.ts       # ATS rule engine
│   ├── export.ts            # JSON / CSV / PDF-print export
│   └── supabase/            # server + browser Supabase clients
└── middleware.ts            # auth-gate for /dashboard, /cv/*
```

## Out of scope (P1, per SPEC)

DOCX export, LinkedIn/PDF import, public share links, collaboration.
