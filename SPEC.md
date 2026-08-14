# SPEC — CV Builder

## Goal

A web app for building professional, ATS-compliant CVs. Users edit their CV
through structured sections with a live preview that matches the exported
output exactly, then export to PDF, JSON, and CSV. Data is persisted per
account, not just in the browser, so it survives device changes and cache
clears.

## In scope (P0 — full MVP, not a stripped-down slice)

- **Auth:** email magic-link sign-in (no password).
- **CV editor**, section-based, in this order:
  1. Personal info (name, contact, location, links)
  2. Summary
  3. Work experience
  4. Education
  5. Skills
  6. Certifications
  7. Languages
  8. Projects
  9. Custom section (user-defined title + free entries)
- **Reordering:** drag-and-drop for section order and for entries within a
  section.
- **Autosave:** debounced save on every edit, with a visible save-state
  indicator (saving / saved / offline-queued). Edits made while offline or
  mid-request-failure must be queued and retried — never silently lost.
- **Live preview** that is pixel-faithful to the exported PDF — same fonts,
  spacing, and pagination, verified across Chrome, Safari, and Firefox.
- **Templates:** at least 3 —
  - 2 ATS-friendly (single column, no tables, no background images)
  - 1 two-column/creative template with photo support
- **Export formats:**
  - **PDF** — primary output, print-accurate, matches preview exactly
  - **JSON** — full data backup/export, re-importable
  - **CSV** — tabular export of work experience and education entries
- **Multi-CV management:** a user can create and manage multiple CVs (e.g.
  tailored per job application).
- **ATS checker:** flags template/content choices likely to break ATS parsing
  (tables, background images, non-standard fonts, images-as-text).
- **Validation on all inputs:** e.g. malformed email, end date earlier than
  start date, required fields empty.

## Out of scope (P1 — deliberately deferred, not silently cut)

- DOCX export (more complex format fidelity; separate cycle)
- Import from LinkedIn or existing PDF (requires OCR/parsing — quality risk,
  not part of MVP)
- Public shareable view-online link
- Multi-user collaborative editing on one CV

## Acceptance criteria (stopping condition for the completion loop)

- [ ] Create account → create CV → fill all 8+1 section types → no data loss
      on refresh or mid-edit network loss
- [ ] Preview and exported PDF are visually identical across Chrome, Safari,
      Firefox
- [ ] PDF / JSON / CSV exports all open correctly with no data loss or
      corruption, including Vietnamese diacritics
- [ ] Re-importing an exported JSON restores 100% of the original data
- [ ] ATS checker correctly flags templates/content using tables or
      background images
- [ ] All inputs are validated (malformed email, invalid date ranges, empty
      required fields, etc.)
- [ ] Zero paid resources/tiers enabled at any point