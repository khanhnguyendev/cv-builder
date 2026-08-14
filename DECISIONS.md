# DECISIONS — CV Builder

Running log of every non-obvious choice. New decisions appended at bottom.

## Stack (2026-08-14)

| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js 14 App Router + TypeScript | RSC data fetching, API routes, first-class Vercel deploy, matches team-standard defaults for an app of this shape. |
| Hosting | Vercel Hobby (free) | 100 GB bandwidth/mo, serverless functions, matches Next.js. Zero-cost at MVP scale. |
| DB + Auth | Supabase Free | Postgres + magic-link email auth in one service. 500 MB DB + built-in SMTP is enough for MVP. Avoids adding Clerk + Resend (two extra vendors) when Supabase covers both. |
| Email (magic link) | Supabase built-in SMTP | Free 3 emails/hour for demo; SPEC does not need mass email. When user needs more, they add a custom SMTP (Resend free tier) — a config swap, no code change. |
| ORM | Supabase JS client (no ORM) | Data model is small. Adding Prisma/Drizzle is overhead we don't need. RLS handles authz at the DB. |
| UI kit | Tailwind + hand-rolled shadcn-style primitives | Keeps deps lean, avoids radix version churn. Only build the primitives we need. |
| Forms | React Hook Form + Zod | RHF for perf on large forms (CV editor has many fields); Zod for both client and server validation from one schema. Acceptance criteria demand real validation on all inputs. |
| Client state | Zustand for editor doc; React Query for server sync | Editor is a single big document — Zustand is the simplest correct fit. React Query handles autosave retries, offline queue, cache. |
| Drag-drop | @dnd-kit/core + @dnd-kit/sortable | Accessible (keyboard reorder), modern React support, actively maintained. |
| PDF export | **Client-side `window.print()` from a dedicated print route** | This is the single decision that makes "preview and PDF are visually identical" *provably* true — the preview and the PDF are the same DOM. Any server-rendered PDF (react-pdf, puppeteer) has divergence risk. Also: zero server cost, cross-browser Print-to-PDF is universal (Chrome/Safari/Firefox all ship it), Vietnamese diacritics work because browser fonts handle them natively. Trade-off: user sees browser's print dialog. Acceptable for MVP; guaranteed fidelity beats one-click convenience. |
| JSON export/import | Plain download of the full CV JSON blob + upload back through the create-CV flow | Re-import round-trip is a hard acceptance criterion — this makes it structurally impossible to lose data. |
| CSV export | csv-stringify or hand-rolled (tiny scope: work + education tables) | Small enough to not warrant a dep; will hand-roll with proper RFC 4180 quoting for diacritics. |
| ATS checker | Client-side rule engine over the CV JSON + selected template metadata | Rules: template.usesTables, template.usesBackgroundImages, non-standard fonts, images-as-text (photo in ATS template). Runs on every save, surfaced in editor sidebar. |
| Autosave | Debounced 800 ms → Supabase upsert. On network failure: enqueue to localStorage keyed by cv_id, retry on reconnect. Save indicator states: idle/saving/saved/offline-queued/error. | Meets "queued and retried — never silently lost" acceptance criterion. |
| Testing | Vitest (unit) + Playwright (E2E of critical flows) | Vitest for zod schemas, CSV/JSON serializers, ATS rules. Playwright to exercise the full editor→export loop cross-browser (matches "cross-browser" acceptance criterion). |
| Fonts | Inter (UI + templates) + system fallback + a serif (Source Serif 4 or similar) for the classic ATS template | Both fully support Vietnamese diacritics; free (OFL). Bundled via `next/font` so no external font-CDN request. |
| Photo storage | Base64-embedded in CV JSON (with a small size cap, e.g. 500 KB after client-side compression) | Avoids adding Supabase Storage as a fourth service dimension. Keeps exports self-contained (JSON round-trip works without needing signed URLs). |
| Package manager | pnpm | Fast, disk-efficient, works cleanly on Vercel. |

## Deferred (not silently cut)

- DOCX export → SPEC P1.
- LinkedIn/PDF import → SPEC P1.
- Public share links, collaboration → SPEC P1.
- Custom SMTP for magic-link email at higher volume → config swap, no code change.

## External accounts the user must supply

We cannot create these on the user's behalf. Will be batched into ONE message at deploy time:

1. **Supabase project** — need `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server-only, for admin ops if needed). Free tier fits comfortably.
2. **Vercel account** — for deployment. Free Hobby tier.

Local development runs against a local Supabase instance (`supabase start` via the Supabase CLI) so we don't block early implementation on the user setting up an account.

## Zero-cost verification

Every service listed has a free tier that covers MVP-scale traffic:
- Vercel Hobby: 100 GB bandwidth, 100 GB-hrs serverless compute → fine.
- Supabase Free: 500 MB DB, 50k monthly active users, 5 GB egress, 3 emails/hr → fine.
- No usage-based overages will be enabled without asking.
