# CV Builder — Prototype Prompting Guide

> Step-by-step prompts for Claude Design (`claude.ai/design`).
> Phase 1 creates the design system. Phase 2 builds all screens in one project. Phase 3 audits consistency.
>
> Current app feels "too simple / generic SaaS". Goal of this prototype: keep it professional and ATS-serious, but make it feel like a **premium product** — considered typography, real hierarchy, editorial polish, tasteful motion — not a Tailwind starter template.

---

## Phase 1: Design Tokens (create as Design System)

### Prompt 1.1 — Design Token System

```
Create a premium design system for "CV Builder" — a web app that helps professionals build ATS-compliant CVs with a live preview and PDF export.

## Brand personality
Editorial, confident, quietly premium. Think a mix between Linear (crisp neutrals, restraint), Notion (warm, humane), and a modern print magazine (typographic authority). It should feel like a tool a senior professional trusts with their career — NOT a generic Tailwind SaaS starter.

Avoid: purple gradients, generic blue "primary" buttons, cartoon illustrations, glassmorphism, cluttered cards-inside-cards.

## Output as CSS custom properties (light + dark via `.dark` class) plus a visual swatch page rendering every token in BOTH modes side by side.

## Color tokens

Neutral (warm off-white → deep ink, 10 steps):
- Not pure gray. Slight warm undertone (a whisper of yellow/brown), similar to a fine paperback book page.
- --neutral-0 (pure white surface)
- --neutral-50 (app background — warm off-white, ~#FAFAF7)
- --neutral-100, 200, 300, 400, 500, 600, 700, 800
- --neutral-900 (deep ink for headings, near-black with warmth)

Accent — pick ONE serious color that reads as trustworthy but not corporate-blue clichéd. Suggested: deep ink-blue (~#1F3A8A) OR a deep evergreen (~#0F5F4E) OR a burnt sienna (~#B4531A). Choose one and stick to it.
- --accent (base)
- --accent-hover (darker)
- --accent-fg (text on accent)
- --accent-soft (5% tint for chip backgrounds)

Semantic:
- --success, --success-soft, --success-fg (subtle emerald)
- --warning, --warning-soft, --warning-fg (amber)
- --danger, --danger-soft, --danger-fg (muted red, not fire-engine)
- --info, --info-soft, --info-fg

Surface levels (elevation via color, not shadow):
- --surface-page (app bg)
- --surface-raised (cards)
- --surface-sunken (input backgrounds, sidebar)
- --surface-overlay (modals, popovers)

Domain-specific status tokens (used all through the app):
- --save-idle, --save-saving, --save-saved, --save-offline (dot indicator colors)
- --ats-pass (all green), --ats-warn, --ats-error (matching semantic tokens)

Dark mode: swap neutrals to warm charcoals (NOT pure black — ~#141210 background), keep accent perceptually equivalent, soften semantic tints.

## Typography

Font stack:
- --font-display: "Fraunces", "Source Serif 4", Georgia, serif — for hero headlines and CV template names (gives editorial voice)
- --font-sans: "Inter", "Söhne", system-ui, sans-serif — for UI, body, forms
- --font-mono: "JetBrains Mono", ui-monospace, monospace — for JSON preview, code

Type scale (major-third-ish, tight):
- --text-xs (12/16), --text-sm (14/20), --text-base (15/24), --text-lg (17/26)
- --text-xl (20/28), --text-2xl (24/32), --text-3xl (30/38), --text-4xl (40/44), --text-5xl (56/60)

Weights: 400, 500, 600, 700. Display font uses 400 and 600 only.
Tracking: display tight (-0.02em), body normal, all-caps micro-labels wide (0.08em).

Vietnamese diacritics MUST render correctly (test with "Nguyễn Khánh Nguyên", "Hà Nội, Việt Nam", "Bằng cử nhân"). Confirm the chosen fonts include Vietnamese subsets.

## Spacing
Base 4px. Scale: 1 (4), 2 (8), 3 (12), 4 (16), 5 (20), 6 (24), 8 (32), 10 (40), 12 (48), 16 (64), 20 (80), 24 (96).

## Radius
--radius-sm (4), --radius-md (8), --radius-lg (12), --radius-xl (16), --radius-2xl (24), --radius-full.

## Shadow (very restrained, warm, low-opacity — NOT the default Tailwind shadows)
--shadow-xs (subtle 1px hairline for cards)
--shadow-sm (card lift)
--shadow-md (popover)
--shadow-lg (modal)
--shadow-focus-ring (accent glow at 20% opacity, for :focus-visible)

## Component tokens

**Buttons** — 3 variants × 3 sizes:
- Variants: primary (filled accent), secondary (neutral surface + border), ghost (transparent hover)
- Sizes: sm (h32), md (h40), lg (h48)
- Loading state (spinner replaces label, keeps width), disabled state
- Icon-only variant (square)

**Inputs** — text, textarea, month picker, select, file drop:
- States: rest, hover, focus (accent ring), filled, error (danger border + helper text), disabled
- Compact and standard heights
- Inline label OR floating label OR top-aligned label — pick ONE and use it everywhere

**Cards** — one clean spec:
- Radius --radius-lg, --shadow-xs by default, 1px hairline border in --neutral-200
- Padding variants (sm/md/lg)
- NO gradient headers, NO colored top borders

**Badges/pills** — for status ("ATS Ready", "Draft", "Vietnamese"), skill chips, template tags. Soft background + solid text of same hue.

**Avatars** — 24/32/40/56/80px, circular, fallback = initials on neutral background

**Navigation**:
- Sidebar (editor) — icon + label, active state, collapsed state
- Top bar (app-wide) — logo left, actions right, sticky, backdrop-blur when scrolling
- Breadcrumb — subtle, for editor > dashboard link

**Save indicator** — a status pill component with 4 states (idle dot, spinning saving, checkmark saved, offline cloud icon queued). This is a signature UI element; design it with care.

**Empty state** — one reusable pattern: subtle illustration or icon, headline (display font), subhead, one primary action.

**Modal** — centered, backdrop blur, close on esc, focus trap. Sizes sm/md/lg.

**Toast** — bottom-right stack, 4 variants (info/success/warn/error), auto-dismiss with progress bar.

## Deliverable
- Full CSS in a single stylesheet
- A "tokens" preview page showing: color swatches (light + dark), type scale specimens (with Vietnamese sample text), spacing scale, radius scale, shadow scale, and one example of every component variant
- Everything visible in BOTH light and dark mode side by side
- No external CDN dependencies — inline fonts via @font-face with data URLs, or fall back to system-ui gracefully

This design system will be used to build 8 screens of a CV builder app. Consistency matters more than novelty. Design it so screens built against it feel like the same product.
```

---

## Phase 2: Screen Prototypes (one project, sequential)

### Shared Context Block (paste at top of EVERY Phase 2 prompt)

```
You are designing screens for "CV Builder" (career tools) — a web app for building ATS-compliant CVs with a live preview and PDF export.

## Design rules (apply to every screen)
- Desktop-first: 1440px viewport primary, but must be responsive down to 768px (below that, editor collapses to single column with preview accessible via a "Preview" toggle).
- English primary language for UI. Sample CV data uses realistic Vietnamese names and locations to prove diacritic rendering ("Nguyễn Khánh Nguyên", "Hà Nội, Việt Nam", "+84 90 123 4567").
- Use the design tokens from [PASTE YOUR PHASE 1 DESIGN SYSTEM ARTIFACT URL HERE]. Do not invent new colors, fonts, or radii — reuse tokens.
- All interactive elements minimum 40px hit target on desktop, 44px on mobile.
- Every authenticated screen (Dashboard, Editor) has the same top bar: wordmark left ("CV Builder" in display font), "Docs" link, avatar dropdown right (email + Sign out).
- Editor also has a second sticky bar below the top bar with: CV title (editable inline), save indicator, template name, "Preview PDF" button, "Export ▾" split button.
- Dark mode support via `.dark` class toggle. Show both modes when the screen has non-trivial content.
- Make it feel like a polished native app — considered whitespace, refined typography, honest hierarchy — NOT a Tailwind starter.
- Anti-slop guardrails: NO purple/pink gradients on cards, NO glassmorphism, NO oversized emoji, NO stacked cards-inside-cards-inside-cards, NO generic "Trusted by" logo strip on the landing page.

## Realistic sample data to reuse across all screens
- User: Nguyễn Khánh Nguyên — ngokhanhnguyen97@gmail.com — Hà Nội, Việt Nam — Senior Software Engineer
- Companies: VNG Corporation, Tiki, Momo, FPT Software, Grab (Vietnam office)
- Schools: VNU University of Engineering and Technology, RMIT Vietnam, FPT University
- Job titles: Senior Software Engineer, Tech Lead, Backend Engineer, Product Engineer
- Skills categories: "Languages" (TypeScript, Go, Python), "Cloud & Infra" (AWS, GCP, Kubernetes, Terraform), "Databases" (PostgreSQL, Redis, ClickHouse)
- CV titles: "Nguyên — Senior Engineer (Grab)", "Nguyên — Tech Lead (Sea)", "Untitled CV"
- Templates: "Classic" (serif, single column, ATS), "Modern" (sans, single column, ATS), "Creative" (two-column, photo, non-ATS)

## Section types used inside a CV
Personal info, Summary, Work Experience, Education, Skills, Certifications, Languages, Projects, Custom Section. Each section is drag-reorderable; entries within each section are also drag-reorderable.
```

---

### Prompt 2.1 — Landing Page

```
[PASTE SHARED CONTEXT BLOCK]

## Screen: Landing Page (/)

Public marketing page. Signed-out visitors see "Sign in" + "Start building"; signed-in users see "Open dashboard".

Design a landing page with clear editorial polish — this is what pulls the "too simple" complaint. Push it further.

## Structure

1. **Top nav** — wordmark left, right-side links: "How it works", "Templates", "Pricing (Free)". CTA button "Open app". Sticky with a subtle backdrop-blur once scrolled 40px.

2. **Hero** — asymmetric two-column, 60/40 split:
   - Left: eyebrow badge ("ATS-friendly · Free forever · No signup to try") in caps. Display headline in Fraunces serif, 5xl, tight tracking: "Build a CV that actually gets read." Subhead, 20/28, neutral-600, 2 sentences on live preview + PDF fidelity. Two CTAs: "Start building →" (primary, lg) + "Sign in" (ghost, lg). Below CTAs: micro-row of trust signals — "Vietnamese diacritics ✓ · PDF pixel-perfect ✓ · Zero paid tiers ✓" as small text with checkmarks, not badges.
   - Right: a REAL-LOOKING screenshot of the app editor — split-pane, sidebar with sections list, right side showing the actual CV preview (with Nguyên's data). Slight tilt (~3deg), soft warm shadow, floating "Saved just now" pill overlaid on top. Not a generic laptop mockup — a cropped browser frame with the actual product visible.

3. **Feature grid** — 3 tiles, but NOT boring identical cards. Instead: an editorial bento — one tall tile "Pixel-perfect PDF" with a mini before/after ("preview" vs "export"), one wide tile "ATS-friendly" with a mini ATS scorecard showing "✓ Fonts standard · ✓ No tables · ⚠ Photo not recommended", one tile "Own your data" showing an export dropdown (PDF · JSON · CSV) mid-open.

4. **Templates preview strip** — a horizontal scrollable row of the 3 templates (Classic serif, Modern sans, Creative two-col) as actual CV thumbnails filled with sample data. Each card: template name in display font, one-line description, "ATS friendly" or "Creative" pill. On hover: slight lift + "Try this template →" reveal.

5. **How it works** — 3 numbered steps in horizontal layout: 01 Fill in your sections → 02 Watch the live preview → 03 Export & apply. Numbers set in Fraunces display font at 4xl, muted. Each step: one crisp illustration or product screenshot fragment, not stock icons.

6. **Free-forever section** — an honest, understated block: "There is no paid tier. This is not a freemium wedge. You will not be upsold." Small print underneath: "Runs on free-tier Vercel + Supabase. Open source under MIT." Set in serif for tone.

7. **Footer** — three columns: Product (Templates, Export formats, ATS checker), Resources (GitHub, Docs, Changelog), Legal (Privacy, Terms). Wordmark bottom-left, tiny "Made in Hà Nội" bottom-right.

## States
- **State A: signed-out visitor** — CTAs are "Start building" (primary) + "Sign in" (ghost). Nav shows "Open app" as ghost.
- **State B: signed-in visitor** — Nav wordmark left, single "Go to dashboard →" primary CTA right. Hero primary CTA changes to "Continue where you left off →". Below hero CTA: a small "Last edited: Nguyên — Senior Engineer (Grab) · 2 hours ago" recent-CV chip that links to the editor.
- **State C: demo mode banner** — top-of-page thin banner (bg --info-soft, text --info-fg): "Demo mode — CVs saved to your browser only. Sign in to sync across devices." Dismissible ×. This state stacks on top of States A/B.

Show all three states as separate frames. Both light and dark mode for State A.
```

---

### Prompt 2.2 — Sign-in

```
[PASTE SHARED CONTEXT BLOCK]

## Screen: Sign-in (/sign-in)

Auth page. Two methods: Google OAuth (primary), email magic link (secondary).

## Structure

Centered card (max-w 420px) on a page with subtle background — a warm neutral gradient OR a large translucent wordmark in the background. Card contains:
- Small wordmark centered top
- Display-font headline: "Welcome back." (or "Sign in to continue" for new visitors)
- Subhead: "Your CVs stay synced across every device you use."
- Primary button: "Continue with Google" — full-width, with the multi-color Google G icon, white background, neutral border, sits above the divider.
- "or continue with email" divider — hairline + centered text
- Email input with floating label
- Primary button: "Send magic link" — full-width, filled accent
- Below the form: tiny helper text "We'll email you a one-tap link. No password to remember."
- Below that: link to Terms + Privacy (very small, neutral-500)

## States (design each as a separate frame)

- **State A: idle** — clean, both methods visible, submit button enabled
- **State B: loading (email submitting)** — email button shows spinner + "Sending magic link…", form disabled
- **State C: loading (Google redirect)** — Google button shows spinner + "Redirecting to Google…"
- **State D: magic link sent success** — the card content is replaced with a success view: a subtle envelope illustration OR a big serif checkmark, headline "Check your inbox", body "We sent a sign-in link to <b>ngokhanhnguyen97@gmail.com</b>. It expires in 15 minutes.", secondary button "Use a different email" (ghost)
- **State E: error** — inline field error under email input ("Please enter a valid email address."), OR an error banner above the form ("Failed to send magic link. Please try again.") in --danger-soft. Form is re-enabled.

## Accessibility
- Focus visible on all inputs (thick accent ring, not the default browser dotted)
- The Google button is keyboard-focusable and has the proper label
- Error text is announced (aria-live="polite")

Include a subtle "← Back to homepage" link in the top-left of the page, outside the card.

Show all 5 states. Light mode only.
```

---

### Prompt 2.3 — Dashboard (Multi-CV List)

```
[PASTE SHARED CONTEXT BLOCK]

## Screen: Dashboard (/dashboard)

The user's personal library of CVs. This is where they land after sign-in. They can have many CVs — one per role, one per industry, one per language.

## Structure

- **Top bar** — as defined in shared rules (wordmark, Docs, avatar dropdown)
- **Page header** — display-font h1 "My CVs", subhead "Create as many as you need — one per job application if you like." Right side: "Import JSON" (secondary) + "New CV" (primary) buttons.
- **Filter/search row** — search input ("Search CVs…"), sort dropdown ("Recently edited ▾" | "Alphabetical" | "Date created"), view toggle (grid / list). Not filters, just search + sort + view mode.
- **CV grid (default view)** — responsive grid, 3 per row at 1440px, 2 at 1024px, 1 at 768px. Each CV card:
  - Header: title (semibold, sm-lg) + kebab menu (right)
  - Body: a MINIATURE PREVIEW of the actual CV rendered inside the card — showing the real template with real headings visible (not just "Untitled" placeholder text). The preview is grayscale + slightly zoomed out. Aspect ratio matches Letter paper (8.5:11).
  - Footer row: template pill ("Classic · ATS"), page count ("2 pages"), timestamp ("Edited 2h ago")
  - Hover: card lifts subtly, "Edit →" reveal appears on the preview overlay
  - The kebab menu opens a popover: Rename, Duplicate, Download PDF, Export JSON, Export CSV, Delete (danger, at the bottom, separated by a divider)

## States (design each as a separate frame)

- **State A: populated (5 CVs)** — grid with 5 realistic CVs, varied titles, varied templates. Include one with a Vietnamese name in the preview to prove diacritics.
- **State B: empty (no CVs yet)** — replace the grid area with a large, centered empty state: subtle illustration (a stack of blank sheets), headline in display font "Start your first CV", subhead "Create from scratch or import an existing CV JSON.", primary CTA "New CV" + secondary "Import JSON". This is a first-run experience, so make it warm and non-generic.
- **State C: loading** — skeleton grid (6 placeholder cards with shimmer animation implied via stripes)
- **State D: single card focused with kebab menu open** — showing the full action popover with the Delete separated at the bottom
- **State E: rename inline** — clicking Rename converts the card title into an inline input with a Save/Cancel button pair. NO ugly window.prompt() modal — this must be inline.
- **State F: delete confirmation modal** — a small centered modal: warning icon (danger tone), headline "Delete this CV?", body "'Nguyên — Senior Engineer (Grab)' will be permanently deleted. This cannot be undone.", Cancel + Delete (danger primary) buttons.
- **State G: import in progress** — small toast bottom-right: spinner + "Importing 'nguyen-cv-2025.json'…"
- **State H: import success** — toast: "Imported successfully. Opening editor…"
- **State I: import error** — toast (danger tone): "Invalid CV JSON. Expected fields: personal.fullName, sections[]. Retry?"

Show all states. Dark mode for State A only.

Also design an alternate LIST view (State A variant) — same data, but table-style rows: preview thumb (small) + title + template + updated + actions. Less visual, more scannable for users with 20+ CVs.
```

---

### Prompt 2.4 — CV Editor (Main Screen)

```
[PASTE SHARED CONTEXT BLOCK]

## Screen: CV Editor (/cv/[id]) — THIS IS THE APP'S HERO SCREEN

Split-pane editor. Left ~44%: structured form editor with all sections. Right ~56%: live preview that is pixel-identical to the exported PDF.

The current implementation is functional but visually flat. Please redesign it to feel like a considered, professional writing tool — think Linear's issue view, Notion's page editor, Figma's inspector.

## Layout

- **Top bar** (60px) — wordmark left, breadcrumb "Dashboard / [CV title editable]", right: save indicator pill, "Preview PDF" button, "Export ▾" split-button (dropdown: PDF, JSON, CSV, Open print view), avatar
- **Editor sidebar** (left column, scrollable):
  - **Template picker card** — 3 template thumbnails side-by-side (small rendered previews with real content, not just names), radio-selectable, currently-selected has an accent ring + checkmark. Below each: name + ATS/Creative pill.
  - **ATS check card** — collapsible. Header: "ATS check" + status pill on right ("All clear" green | "2 warnings" amber | "1 error" red). Expanded body: a list of findings, each with severity icon, message, and a "Fix" inline link that jumps to the offending section.
  - **Sections navigator** — like Notion's outline. A vertical list of the CV's sections (Personal, Summary, Work Experience, Education, …) with drag handles (⋮⋮), completion percentage per section, and click-to-scroll. Sections can be reordered by dragging.
  - **Section editor cards** (the main body) — one card per section, in reorder order. Each card:
    - Header: drag handle + section title (editable inline) + "…" menu (rename, remove)
    - Body: structured form fields for that section type
    - Footer: "+ Add [entry type]" button
  - **Add section chip row** — pill-shaped chips for each section type that isn't yet added: "+ Work Experience", "+ Skills", etc. Already-added types are disabled/greyed. "+ Custom Section" is always available.
- **Preview pane** (right column):
  - **Preview toolbar** (sticky, 44px) — left: "Preview" label + template name pill, center: page indicator ("Page 1 of 2"), right: zoom controls (− 70% +), a "Fit width" toggle, and a device toggle (Screen / Print).
  - **Preview viewport** — the actual CV rendered on a Letter-sized sheet with a subtle drop shadow, centered on a warm neutral --surface-sunken background. When zoom is > 100%, the viewport scrolls.

## Section editor form specifics

Design ONE detailed section editor (Work Experience) fully expanded, with:
- 2 work entries visible
- Each entry: role + company (side-by-side inputs), location, start month + end month + "I currently work here" checkbox, bullet points list (each with textarea + delete ×, + Add bullet button at bottom)
- Drag handle on the LEFT edge of the entry card (only visible on entry hover)
- Entry-level "Remove" ghost button top-right
- Empty state within a section: "No positions added yet." with "+ Add position" button

## States (design each as a separate frame)

- **State A: fully populated** — a real filled-in CV with 4 sections visible, live preview on the right showing the same data rendered as Classic template. Save indicator shows "Saved 12s ago". Everything at rest.
- **State B: mid-edit (typing)** — a bullet point being edited, cursor visible in the textarea, save indicator shows "Saving…" with the spinner variant. Preview shows the latest text in near-real-time.
- **State C: offline / save failed** — save indicator shows "Offline — 3 edits queued" (info tone with cloud-off icon). A subtle banner appears above the top bar: "You're offline. Your edits are queued and will save when you reconnect."
- **State D: ATS check with errors** — the ATS card is auto-expanded showing 1 error (e.g. "Creative template uses a background image") + 2 warnings, with "Fix" links.
- **State E: template switcher popover** — a richer template picker as a popover (triggered by clicking the template pill in the top bar). Shows all 3 templates as bigger preview cards with sample renderings.
- **State F: preview at 100% zoom** — showing a full CV page in the preview pane, scroll indicator visible.
- **State G: mobile (768px)** — sidebar takes full width; a floating "Preview" button bottom-right opens the preview as a full-screen sheet.
- **State H: dragging a section** — a section card is being dragged, semi-transparent with an accent-tinted border and a "drop indicator" line showing where it will land.
- **State I: dark mode** — full editor in dark mode, populated state.

Show all 9 states. Prioritize A, D, E, G, I — these are the ones that most sell "premium".

## Signature details to include
- The save indicator is a proper pill with an animated dot, not a plain "Saved" text. In "Saving…" state the dot pulses.
- The preview sheet has a real, warm shadow — not the default Tailwind shadow-md.
- Section titles in the editor use the display font (Fraunces) at a modest size — a small typographic hierarchy signal.
- Keyboard shortcut hints appear on hover of key buttons (e.g. "Preview PDF ⌘ P").
```

---

### Prompt 2.5 — Print / Export View

```
[PASTE SHARED CONTEXT BLOCK]

## Screen: Print view (/cv/[id]/print)

A dedicated route that shows JUST the CV, sized to Letter paper, for the browser's Save-as-PDF dialog. This is what the user sees when they click "Preview PDF" or "Open print view".

## Structure

- **Very slim top toolbar** (visible on screen, hidden in @media print) — left: "← Back to editor", center: "Save this page as PDF (⌘/Ctrl + P)", right: "Download PDF" primary button that programmatically triggers window.print(). This bar disappears in print mode.
- **The CV sheet itself** — full 8.5" × 11" Letter page, exactly as it will export, centered on a light --surface-sunken background with a soft shadow. If the CV is multi-page, show all pages stacked vertically with 24px of gap.

## Design all 3 template renderings (each as a separate frame, populated with realistic Vietnamese data)

- **Template 1: Classic (serif, single-column, ATS)** — Fraunces or a similar serif. Uppercase small-caps section headings with a hairline rule underneath. Tight, print-authoritative layout. Nguyên's data.
- **Template 2: Modern (sans, single-column, ATS)** — Inter throughout. Slightly more air between sections. Section headings in a heavier weight rather than uppercase. Same data as Template 1, so the comparison is fair.
- **Template 3: Creative (two-column with photo, non-ATS)** — Left 2.4in column with a subtle warm-tinted background: photo (circular, 1.6in), contact info, skills, languages. Right column: summary, work experience, education, projects. Same data.

For each template, include:
- Correct hierarchy — name at top ~22pt, headline ~13pt italic-muted, section headings ~11pt.
- Bullet points using a proper en-dash or refined bullet character, not the default disc.
- Vietnamese diacritics rendering correctly on all diacritic-heavy words ("Nguyễn", "Hà Nội", "Việt Nam").
- Consistent left/right alignment — job title left, dates right, using tabular numerals.

## States
- **State A: on-screen preview** with the toolbar visible
- **State B: print mode** — same page, toolbar removed, pure white background, edge-to-edge sheet, page-break preview

Show State A for all 3 templates + State B for Template 1.
```

---

### Prompt 2.6 — Empty States, Loading, and Errors

```
[PASTE SHARED CONTEXT BLOCK]

## Screen: Global states — the "premium" litmus test

Design consistent, non-generic patterns for the moments users usually hate. If these feel considered, the whole app feels considered.

## Design all of the following as separate frames

1. **404 — not found** — display-font "This page went for a walk.", subhead one line, primary "← Back to dashboard" button. Include a small illustration (a torn paper corner or a bent paperclip) — subtle, monochrome, on-brand. NOT a generic 404 illustration.

2. **500 — server error** — "Something on our end broke." + "Your data is safe. This is a display problem, not a data problem." + "Try again" button + "Report this" link.

3. **CV not found (in editor)** — display-font "That CV isn't here anymore.", body "It may have been deleted, or the link is wrong.", primary "← Back to dashboard".

4. **Session expired** — a mid-app modal: "You've been signed out.", body "We couldn't refresh your session — you'll need to sign in again to keep editing. Your last edits are saved.", primary "Sign in" + secondary "Discard".

5. **Loading — full page** — a centered logomark with a subtle pulse (NOT a spinner in the middle of nowhere), tagline "Loading your workspace…"

6. **Loading — inline (skeletons)** — for the dashboard grid and the editor's section list. Skeleton bars in --neutral-200 with a slow shimmer.

7. **Toast stack — 4 variants** — one info, one success, one warning, one error, stacked bottom-right. Each has icon + title + optional description + close ×. Auto-dismiss progress bar at bottom.

8. **Confirmation modal — destructive** — "Delete this CV?" as designed in Dashboard. Include this here for cross-reference.

9. **Offline banner** — a slim persistent bar under the top nav: cloud-off icon + "You're offline. Edits are being queued locally." with a subtle animated ellipsis.

10. **Onboarding hint tooltip** — a first-time overlay on the editor pointing to the ATS check card: "New — see how ATS-friendly your CV is at a glance." with "Got it" dismiss button.

Show all 10 states. Light mode. Consistent typographic voice throughout — warm, direct, never robotic.
```

---

## Phase 3: Review (same project)

### Prompt 3.1 — Consistency Audit

```
Please audit every screen we've built in this project and produce a written report grouped by category:

1. **Design token usage** — flag any spot where a color, font, radius, spacing, or shadow was invented instead of pulled from the design system.
2. **Typography** — do all display-font uses feel consistent? Any inconsistent tracking, weight, or scale steps?
3. **Component reuse** — did we accidentally create three slightly different button styles? Different card paddings? Different empty-state patterns?
4. **Navigation** — is the top bar identical across every authenticated screen? Is the breadcrumb pattern used consistently?
5. **Save indicator** — is it visually identical everywhere it appears? Same 4 states (idle / saving / saved / offline)?
6. **Empty states** — do all empty states follow the same pattern (illustration + headline in display font + subhead + one primary CTA)?
7. **Error/warning colors** — are semantic colors used consistently for ATS check, form errors, delete confirmations, error toasts?
8. **Terminology** — do we say "CV" everywhere (never "resume")? "Sections" (never "blocks")? "Entries" (never "items")? "Save" (never "Autosave")?
9. **Dark mode** — every screen that has dark mode implemented — is the accent color perceptually equivalent? Any low-contrast issues?
10. **Vietnamese diacritics** — verify every screen that shows sample data renders diacritics correctly ("Nguyễn", "Hà Nội").

For each issue found, list: which screen, what the issue is, and the suggested fix (which token/pattern to use instead). Then fix them where obvious.
```

### Prompt 3.2 — Connected Prototype (optional)

```
Combine all screens into one clickable, navigable prototype for a stakeholder walkthrough.

Flow to enable:
Landing (signed-out) → Sign in → Magic link sent → (skip to) Dashboard (empty) → New CV → Editor (populated) → Preview PDF → back to Editor → Export dropdown → back to Dashboard (now with 1 CV) → kebab menu → Delete → confirm → Dashboard (empty again).

Add a small "Restart demo" button pinned bottom-right.
```

---

## Tips for Better Results

- **Always paste the shared context block at the top of every Phase 2 prompt.** Without it, the design system reference gets dropped and screens drift.
- **If a screen comes back generic**, don't accept it. Reply with: "Make this more editorial — more like a magazine spread, less like a Tailwind starter. Use the display serif more assertively for section headings." Or paste a reference (Linear's editor, Notion's document view, Craft docs) and say "the type authority of this, but our tokens."
- **If the sample data comes back American** ("John Smith", "Google, Inc."), reply with: "Replace all sample data with the Vietnamese sample data from the shared context block. This is a Vietnam-primary app; the diacritics rendering IS the demo."
- **Iterate the Editor first, most.** It's 60% of the perceived quality. Landing and Dashboard are easier to get right.
- **Ship the review phase.** Consistency drift is invisible screen-by-screen and obvious in a walkthrough. The audit catches it before the eng team hits it.
- **When updating a screen mid-project**, always say "reuse the components and tokens from the design system, don't invent new ones." Otherwise it invents new button styles per screen.
