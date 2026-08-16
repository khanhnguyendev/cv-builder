# CV Builder UI Prototyping — Step-by-Step Instructions

How to execute the prompts in `docs/prototype-prompting-guide.md` inside Claude Design (`claude.ai/design`). Written for someone who has never used Claude Design before.

---

## What you're building

| # | Screen | Route | Description |
|---|---|---|---|
| 1 | Landing | `/` | Public marketing page, 3 states (signed-out / signed-in / demo-mode banner) |
| 2 | Sign-in | `/sign-in` | Google OAuth + email magic link, 5 states |
| 3 | Dashboard | `/dashboard` | Multi-CV library, grid + list views, 9 states |
| 4 | Editor | `/cv/[id]` | Split-pane form + live preview — the hero screen, 9 states |
| 5 | Print / Export | `/cv/[id]/print` | 3 template renderings on Letter paper |
| 6 | Global states | (cross-cutting) | 404, 500, session expired, toasts, offline, skeletons — 10 patterns |

**Locale note.** UI text is English. Sample CV data throughout is Vietnamese-primary (Nguyễn Khánh Nguyên, Hà Nội) — this proves diacritic rendering, which is a signed acceptance criterion in `SPEC.md`.

---

## Prerequisites

- Access to `claude.ai/design`
- `docs/prototype-prompting-guide.md` open in a text editor (or a browser tab) so you can copy prompts from it

---

## Phase 1: Create the Design System (do this FIRST)

Everything else depends on this. Do not skip ahead.

### Steps

1. Go to `claude.ai/design`.
2. Click the **"Design systems"** tab in the top navigation.
3. Click **"Create design system"**.
4. Open `prototype-prompting-guide.md` → copy the full contents of **Prompt 1.1 — Design Token System** (inside the fenced code block).
5. Paste into the Claude Design prompt input and send.
6. When it finishes, review the output against this checklist:
   - [ ] Warm off-white neutral scale (NOT pure gray)
   - [ ] Single serious accent color (deep ink-blue / evergreen / burnt sienna) — not the default corporate blue
   - [ ] Fraunces (or similar) display serif + Inter sans + JetBrains Mono
   - [ ] Type specimens render "Nguyễn Khánh Nguyên", "Hà Nội, Việt Nam" correctly with diacritics
   - [ ] Both light AND dark mode swatches visible on the tokens page
   - [ ] Save-indicator token colors (idle/saving/saved/offline) defined
   - [ ] ATS status token colors (pass/warn/error) defined
   - [ ] Component previews include: buttons (3 variants × 3 sizes), inputs (all states), cards, badges, save-indicator pill, empty state, modal, toast
7. If anything is wrong, iterate — reply with what to change (e.g. "the accent is too corporate; try a burnt sienna instead" or "the shadows are too harsh; halve the opacity and warm them").
8. When happy, name the design system **"CV Builder"**.

**Copy the design system's URL** — you'll paste it into the Phase 2 shared context block.

---

## Phase 2: Build All Screens (one project, sequential)

All 6 screens live in ONE project, attached to the "CV Builder" design system. This is how consistency stays.

### Setup

1. Go back to `claude.ai/design` → **"Projects"** tab.
2. Click **"Create project"** → choose **UI mockups** template (or Blank if you prefer).
3. In the project settings, find the **Design system** dropdown → select **"CV Builder"**. This is critical — if you skip it, screens will invent their own tokens.
4. Name the project **"CV Builder — v1 prototype"**.

### Prepare the Shared Context Block (do once)

1. In `prototype-prompting-guide.md`, find the block titled **"Shared Context Block (paste at top of EVERY Phase 2 prompt)"**.
2. Copy it into a scratch note.
3. Replace `[PASTE YOUR PHASE 1 DESIGN SYSTEM ARTIFACT URL HERE]` with the actual URL of the CV Builder design system.
4. Keep this scratch note open for the rest of Phase 2 — you'll prepend it to every screen prompt.

### Build screens one by one

For each of Prompts 2.1 → 2.6:

1. Open a new conversation inside the project.
2. Paste the shared context block first.
3. Paste the prompt for that screen directly below it.
4. Send.
5. Review the output against the checklist below for that screen.
6. If it looks generic or inconsistent, iterate. Do NOT accept the first pass silently.
7. Move to the next screen only when you're happy.

### Recommended order

| # | Order | Screen | Why this order |
|---|---|---|---|
| 1 | Do first | **2.4 Editor** | Hero screen. If this doesn't feel premium, nothing else will. Nail it before moving on. |
| 2 | Second | **2.3 Dashboard** | Second most-seen screen. Sets the tone for post-sign-in experience. |
| 3 | Third | **2.1 Landing** | Public face. Once Dashboard + Editor set the aesthetic, Landing has a language to echo. |
| 4 | Fourth | **2.5 Print view** | Feeds off Editor's template picker. Best done after Editor is stable. |
| 5 | Fifth | **2.2 Sign-in** | Small, low-risk. Do it after the big ones. |
| 6 | Last | **2.6 Global states** | Fill in the seams. Requires the aesthetic to already be established. |

### Screen-specific things to watch for

| Screen | Key checks after generation |
|---|---|
| Editor | Save-indicator is a real pill with animated dot (not plain text). Preview sheet has warm shadow, not default Tailwind. Section titles use display serif. All 9 states rendered. |
| Dashboard | Each CV card contains a MINI ACTUAL PREVIEW (not just placeholder). Kebab menu opens as a popover (not a native `<select>`). Rename is inline (NOT a `window.prompt()` modal). |
| Landing | Feature grid is an EDITORIAL BENTO (varying tile sizes) — not 3 identical cards. Hero screenshot shows real product content with Nguyên's data — not a laptop mockup. |
| Print view | All 3 templates use realistic Vietnamese data. Diacritics render on "Nguyễn / Hà Nội / Việt Nam". Bullet character is refined (en-dash or bespoke), not default disc. |
| Sign-in | Google button uses the correct multi-color G icon. Magic-link success replaces the whole card (doesn't stack under the form). All 5 states rendered as separate frames. |
| Global states | 404 and 500 are on-brand — subtle warm illustrations, NOT generic stock art. Toast stack is bottom-right, 4 variants visible. |

---

## Phase 3: Consistency Review

Same project. New conversation.

1. Paste **Prompt 3.1 — Consistency Audit** into the same project.
2. Read the audit report. Iterate on any screen where drift is called out — reply "fix the drift on <screen> per the audit" and it will re-render just that screen with corrections.
3. When happy, run **Prompt 3.2 — Connected Prototype** (optional, but strongly recommended before showing anyone).
4. Grab the connected-prototype URL — that's your stakeholder link.

---

## Deliverables checklist

- [ ] 1 Design System: **"CV Builder"** — approved, with dark mode
- [ ] 1 Project: **"CV Builder — v1 prototype"** containing:
  - [ ] Landing (3 states)
  - [ ] Sign-in (5 states)
  - [ ] Dashboard (9 states, both grid + list variant)
  - [ ] Editor (9 states, dark mode included)
  - [ ] Print view (3 templates + print-mode frame)
  - [ ] Global states (10 patterns)
- [ ] Consistency audit report (from Phase 3)
- [ ] Connected clickable prototype URL (from Phase 3)

---

## Troubleshooting

**"Design system tokens aren't being applied to my screens."**
The project isn't attached to the design system. Project settings → Design system dropdown → **"CV Builder"**. Regenerate the screen.

**"Fraunces / Inter isn't rendering — I'm getting Times / Arial fallback."**
Claude Design blocks external font CDNs (CSP). The design system needs to inline the fonts via `@font-face` with woff2 data URIs, OR fall back to a system serif/sans that's actually loaded. Reply to the design system generation: "Inline all fonts as woff2 data URIs so nothing loads from a CDN."

**"Vietnamese diacritics look wrong — 'Nguyễn' is missing the hook."**
The chosen font doesn't include the Vietnamese subset. Ask: "Switch the primary sans to a font with full Vietnamese diacritic support (e.g. Inter, Be Vietnam Pro, or Söhne). Test with 'Nguyễn Khánh Nguyên' before returning."

**"Dark mode isn't working — the .dark toggle does nothing."**
The design system defined dark tokens under `@media (prefers-color-scheme: dark)` instead of `.dark { }`. Reply: "Redefine every dark-mode override under `.dark { }` on the root, not inside a prefers-color-scheme media query — the app toggles a class, not a system setting."

**"Screens look inconsistent — one uses a blue accent, another uses green."**
Two things to check: (1) Was the design system attached in the Project settings for both? (2) Was the shared context block pasted at the top of both prompts? If either is missing, screens drift. Re-generate the offending one with both in place.

**"States are cramped — I only see one variant per screen."**
The prompt was too vague on state count. Reply: "Please render each of States A–I as SEPARATE frames laid out horizontally in a single canvas, not just one frame with the populated state." Claude Design will re-lay them out.

**"The Editor looks too much like a generic SaaS dashboard."**
This is the exact failure mode this whole exercise is trying to fix. Reply with: "Push it further toward an editorial writing tool — Linear's issue view, Notion's page editor, iA Writer. Increase the display-serif weight in section headings. Warm the neutrals. Reduce accent color usage to only truly interactive elements. Add more air between sections. Show me a version that would be reviewed favorably by a design-critical audience."

**"The output has cards inside cards inside cards."**
Reply: "Flatten the nesting. Section cards should not sit inside a wrapper card. Use whitespace and typography for hierarchy, not stacked borders."

**"I want to change something small but it re-renders the whole screen."**
Say specifically what you want changed and where: "Only change the save indicator — swap the plain text 'Saved' for a pill with an animated dot and a small checkmark icon. Do not touch the rest of the screen." Being specific about scope prevents thrash.

---

## Once the prototype is approved

Run the `prototype-to-components` skill (if installed) to extract reusable React TSX components from the approved screens. That converts this from a visual reference into a real starting point for `src/components/`.
